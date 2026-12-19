import Foundation

enum GameEngine {
    static let size = 10
    private static let alphabet = Array("AÁBCČDĎEÉĚFGHIÍJKLMNŇOÓPQRŘSŠTŤUÚŮVXYÝZŽ").map(String.init)
    private static let directions = [
        (0, 1), (0, -1), (1, 0), (-1, 0),
        (1, 1), (1, -1), (-1, 1), (-1, -1)
    ]

    private struct Placement {
        let start: CellPoint
        let end: CellPoint
        let cells: [CellPoint]
    }

    static func generate(level: GameLevel) throws -> GameState {
        let words = level.words.sorted { $0.count > $1.count }
        for _ in 0..<100 {
            var board = Array(
                repeating: Array(repeating: "", count: size),
                count: size
            )
            var placements: [Placement] = []
            var success = true

            for word in words {
                let letters = Array(word).map(String.init)
                var candidates: [Placement] = []

                for (dr, dc) in directions {
                    for row in 0..<size {
                        for column in 0..<size {
                            let endRow = row + (letters.count - 1) * dr
                            let endColumn = column + (letters.count - 1) * dc
                            guard (0..<size).contains(endRow),
                                  (0..<size).contains(endColumn) else { continue }

                            var fits = true
                            for index in letters.indices {
                                let existing = board[row + index * dr][column + index * dc]
                                if !existing.isEmpty && existing != letters[index] {
                                    fits = false
                                    break
                                }
                            }

                            if fits {
                                let cells = letters.indices.map {
                                    CellPoint(row: row + $0 * dr, column: column + $0 * dc)
                                }
                                candidates.append(
                                    Placement(
                                        start: CellPoint(row: row, column: column),
                                        end: CellPoint(row: endRow, column: endColumn),
                                        cells: cells
                                    )
                                )
                            }
                        }
                    }
                }

                guard let chosen = candidates.randomElement() else {
                    success = false
                    break
                }

                for (index, point) in chosen.cells.enumerated() {
                    board[point.row][point.column] = letters[index]
                }
                placements.append(chosen)
            }

            if success {
                for row in 0..<size {
                    for column in 0..<size where board[row][column].isEmpty {
                        board[row][column] = alphabet.randomElement() ?? "A"
                    }
                }

                return GameState(
                    board: board,
                    foundWords: [],
                    mistakes: 0,
                    lines: [],
                    levelID: level.id,
                    updatedAt: timestamp()
                )
            }
        }

        throw NSError(
            domain: "CeskaOsm.GameEngine",
            code: 1,
            userInfo: [NSLocalizedDescriptionKey: "Osmisměrku se nepodařilo sestavit. Zkus to znovu."]
        )
    }

    static func cells(from start: CellPoint, to end: CellPoint) -> [CellPoint]? {
        let rowDelta = end.row - start.row
        let columnDelta = end.column - start.column
        let rowStep = rowDelta == 0 ? 0 : (rowDelta > 0 ? 1 : -1)
        let columnStep = columnDelta == 0 ? 0 : (columnDelta > 0 ? 1 : -1)

        guard rowDelta != 0 || columnDelta != 0 else { return nil }
        guard rowDelta == 0 || columnDelta == 0 || abs(rowDelta) == abs(columnDelta) else {
            return nil
        }

        let count = max(abs(rowDelta), abs(columnDelta))
        return (0...count).map {
            CellPoint(
                row: start.row + $0 * rowStep,
                column: start.column + $0 * columnStep
            )
        }
    }

    @discardableResult
    static func select(
        from start: CellPoint,
        to end: CellPoint,
        in state: inout GameState,
        words: [String]
    ) -> SelectionResult {
        // A tap without a drag is not a wrong guess.
        guard start != end else { return .invalid }

        guard let path = cells(from: start, to: end),
              path.allSatisfy({ (0..<size).contains($0.row) && (0..<size).contains($0.column) })
        else {
            state.mistakes += 1
            state.updatedAt = timestamp()
            return .invalid
        }

        let candidate = path.map { state.board[$0.row][$0.column] }.joined()
        let reverse = String(candidate.reversed())
        guard let match = words.first(where: { $0 == candidate || $0 == reverse }) else {
            state.mistakes += 1
            state.updatedAt = timestamp()
            return .missed
        }

        guard !state.foundWords.contains(match) else { return .alreadyFound }
        state.foundWords.append(match)
        state.lines.append(FoundLine(start: start, end: end))
        state.updatedAt = timestamp()
        return .found
    }

    static func stars(for mistakes: Int) -> Int {
        mistakes <= 2 ? 3 : (mistakes <= 5 ? 2 : 1)
    }

    static func timestamp() -> String {
        ISO8601DateFormatter().string(from: Date())
    }
}
