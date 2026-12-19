import Foundation
import Supabase

/// Uses the same Supabase project and RPC contract as the existing web game.
/// The publishable key is public by design; never put a service_role key in the app.
final class SupabaseService {
    static let shared = SupabaseService()

    let client = SupabaseClient(
        supabaseURL: URL(string: "https://ntibfmvdvimrrkwtazmx.supabase.co")!,
        supabaseKey: "sb_publishable_VYLIgFViib7ZgXrnb_HuHQ_6olQ27rq"
    )

    private init() {}

    func currentUserScope() async -> String? {
        guard let session = try? await client.auth.session else { return nil }
        return session.user.id.uuidString
    }

    func signInAsGuest(captchaToken: String) async throws {
        // Reuse an existing session; do not create a fresh anonymous user on every launch.
        if (try? await client.auth.session) != nil { return }
        _ = try await client.auth.signInAnonymously(captchaToken: captchaToken)
    }

    func requestEmailCode(_ email: String, captchaToken: String) async throws {
        try await client.auth.signInWithOTP(
            email: email,
            options: EmailOTPOptions(
                shouldCreateUser: false,
                captchaToken: captchaToken
            )
        )
    }

    func verifyEmailCode(_ email: String, code: String) async throws {
        _ = try await client.auth.verifyOTP(
            email: email,
            token: code,
            type: .email
        )
    }

    func signOut() async throws {
        try await client.auth.signOut()
    }

    func saveGameSession(_ state: GameState) async {
        guard let session = try? await client.auth.session else { return }
        let sessionID = deviceSessionID(
            userID: session.user.id.uuidString,
            levelID: state.levelID
        )
        let params = SaveGameSessionParams(
            p_session_id: sessionID,
            p_level_id: state.levelID,
            p_state: state
        )
        do {
            try await client.rpc("save_game_session", params: params).execute()
        } catch {
            print("Cloud save failed: \(error.localizedDescription)")
        }
    }

    func loadLatestGameSession(levelID: String) async -> GameState? {
        guard (try? await client.auth.session) != nil else { return nil }
        do {
            let rows: [CloudSessionRow] = try await client
                .from("game_sessions")
                .select("state")
                .eq("level_id", value: levelID)
                .order("updated_at", ascending: false)
                .limit(1)
                .execute()
                .value
            return rows.first?.state
        } catch {
            print("Cloud restore failed: \(error.localizedDescription)")
            return nil
        }
    }

    func submitLevelResult(levelID: String, mistakes: Int) async {
        guard (try? await client.auth.session) != nil else { return }
        do {
            try await client.rpc(
                "submit_level_result",
                params: SubmitLevelResultParams(
                    p_level_id: levelID,
                    p_mistakes: mistakes
                )
            ).execute()
        } catch {
            print("Result sync failed: \(error.localizedDescription)")
        }
    }

    private func deviceSessionID(userID: String, levelID: String) -> UUID {
        let key = "ceska-device-session-\(userID)-\(levelID)"
        if let stored = UserDefaults.standard.string(forKey: key),
           let id = UUID(uuidString: stored) {
            return id
        }
        let id = UUID()
        UserDefaults.standard.set(id.uuidString, forKey: key)
        return id
    }
}

private struct SaveGameSessionParams: Encodable {
    let p_session_id: UUID
    let p_level_id: String
    let p_state: GameState
}

private struct SubmitLevelResultParams: Encodable {
    let p_level_id: String
    let p_mistakes: Int
}

private struct CloudSessionRow: Decodable {
    let state: GameState
}
