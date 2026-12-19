import Foundation
import SwiftUI

@MainActor
final class GameStore: ObservableObject {
    @Published private(set) var catalog: GameCatalog?
    @Published var currentState: GameState?
    @Published var previewLine: FoundLine?
    @Published var completionStars: Int?
    @Published var errorMessage: String?

    private var selectedLevel: GameLevel?
    private var localScope = "local-guest"

    init() {
        if let decoded = GameCatalogData.decode() {
            catalog = decoded
        } else {
            errorMessage = "Nepodařilo se načíst katalog úrovní. Vložená data katalogu nejsou platná."
        }
    }

    func start(_ level: GameLevel) {
        selectedLevel = level
        currentState = nil
        completionStars = nil
        previewLine = nil

        Task {
            localScope = await SupabaseService.shared.currentUserScope() ?? "local-guest"
            guard selectedLevel?.id == level.id else { return }

            if let data = UserDefaults.standard.data(forKey: localKey(level.id)),
               let saved = try? JSONDecoder().decode(GameState.self, from: data),
               Self.isValid(saved, for: level) {
                currentState = saved
            } else {
                currentState = nil
            }

            // Restore cloud progress before generating a fresh board. A newly
            // generated board has a newer timestamp and must not mask cloud data.
            if let cloud = await SupabaseService.shared.loadLatestGameSession(levelID: level.id),
               selectedLevel?.id == level.id,
               Self.isValid(cloud, for: level) {
                if let local = currentState {
                    if Self.date(cloud.updatedAt) > Self.date(local.updatedAt) {
                        currentState = cloud
                    }
                } else {
                    currentState = cloud
                }
            }

            guard selectedLevel?.id == level.id else { return }
            if currentState == nil {
                do {
                    currentState = try GameEngine.generate(level: level)
                } catch {
                    errorMessage = error.localizedDescription
                    return
                }
            }
            saveLocally()
        }
    }

    func restart() {
        guard let selectedLevel else { return }
        do {
            currentState = try GameEngine.generate(level: selectedLevel)
            completionStars = nil
            previewLine = nil
            save()
        } catch {
            errorMessage = error.localizedDescription
        }
    }

    func submit(start: CellPoint, end: CellPoint) {
        guard var state = currentState, let level = selectedLevel else { return }
        let result = GameEngine.select(
            from: start,
            to: end,
            in: &state,
            words: level.words
        )
        currentState = state
        previewLine = nil
        save()

        if result == .found && state.foundWords.count == level.words.count {
            let stars = GameEngine.stars(for: state.mistakes)
            completionStars = stars
            Task {
                await SupabaseService.shared.submitLevelResult(
                    levelID: level.id,
                    mistakes: state.mistakes
                )
            }
        }
    }

    func setPreview(start: CellPoint, end: CellPoint) {
        previewLine = FoundLine(start: start, end: end)
    }

    private func save() {
        saveLocally()
        guard let state = currentState else { return }
        Task { await SupabaseService.shared.saveGameSession(state) }
    }

    private func saveLocally() {
        guard let state = currentState else { return }
        do {
            let data = try JSONEncoder().encode(state)
            UserDefaults.standard.set(data, forKey: localKey(state.levelID))
        } catch {
            errorMessage = "Lokální postup se nepodařilo uložit: \(error.localizedDescription)"
        }
    }

    private func localKey(_ levelID: String) -> String {
        "ceska-native-state-\(localScope)-\(levelID)"
    }

    private static func isValid(_ state: GameState, for level: GameLevel) -> Bool {
        state.levelID == level.id
            && state.board.count == GameEngine.size
            && state.board.allSatisfy { $0.count == GameEngine.size }
            && Set(state.foundWords).isSubset(of: Set(level.words))
            && state.foundWords.count == Set(state.foundWords).count
            && state.mistakes >= 0
    }

    private static func date(_ value: String) -> Date {
        ISO8601DateFormatter().date(from: value) ?? .distantPast
    }
}
