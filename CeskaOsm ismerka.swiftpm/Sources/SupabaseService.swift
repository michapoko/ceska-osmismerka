import Foundation

/// Supabase Auth + PostgREST calls over URLSession.
/// Kept dependency-free for the Swift Playgrounds app target.
final class SupabaseService {
    static let shared = SupabaseService()

    private let baseURL = URL(string: "https://ntibfmvdvimrrkwtazmx.supabase.co")!
    private let apiKey = "sb_publishable_VYLIgFViib7ZgXrnb_HuHQ_6olQ27rq"
    private let defaults = UserDefaults.standard
    private let accessTokenKey = "ceska.supabase.accessToken"
    private let refreshTokenKey = "ceska.supabase.refreshToken"
    private let userIDKey = "ceska.supabase.userID"
    private let expiresAtKey = "ceska.supabase.expiresAt"

    private init() {}

    func currentUserScope() async -> String? {
        defaults.string(forKey: userIDKey)
    }

    func signInAsGuest(captchaToken: String) async throws {
        if defaults.string(forKey: accessTokenKey) != nil,
           defaults.string(forKey: userIDKey) != nil {
            return
        }
        let body: [String: Any] = [
            "data": [:],
            "gotrue_meta_security": ["captcha_token": captchaToken]
        ]
        let data = try await request(path: "/auth/v1/signup", method: "POST", body: body, authenticated: false)
        try storeSession(data)
    }

    func requestEmailCode(_ email: String, captchaToken: String) async throws {
        let body: [String: Any] = [
            "email": email,
            "create_user": false,
            "gotrue_meta_security": ["captcha_token": captchaToken]
        ]
        _ = try await request(path: "/auth/v1/otp", method: "POST", body: body, authenticated: false)
    }

    func verifyEmailCode(_ email: String, code: String) async throws {
        let body: [String: Any] = ["email": email, "token": code, "type": "email"]
        let data = try await request(path: "/auth/v1/verify", method: "POST", body: body, authenticated: false)
        try storeSession(data)
    }

    func signOut() async throws {
        defer { clearSession() }
        if defaults.string(forKey: accessTokenKey) != nil {
            _ = try await request(path: "/auth/v1/logout", method: "POST", body: nil, authenticated: true)
        }
    }

    func saveGameSession(_ state: GameState) async {
        guard let userID = defaults.string(forKey: userIDKey),
              let sessionID = deviceSessionID(userID: userID, levelID: state.levelID) else { return }
        do {
            let stateData = try JSONEncoder().encode(state)
            let stateObject = try JSONSerialization.jsonObject(with: stateData)
            let body: [String: Any] = [
                "p_session_id": sessionID.uuidString,
                "p_level_id": state.levelID,
                "p_state": stateObject
            ]
            _ = try await request(path: "/rest/v1/rpc/save_game_session", method: "POST", body: body, authenticated: true)
        } catch {
            print("Cloud save failed: \(error.localizedDescription)")
        }
    }

    func loadLatestGameSession(levelID: String) async -> GameState? {
        guard defaults.string(forKey: accessTokenKey) != nil else { return nil }
        do {
            var components = URLComponents(url: URL(string: "/rest/v1/game_sessions", relativeTo: baseURL)!.absoluteURL, resolvingAgainstBaseURL: false)!
            components.queryItems = [
                URLQueryItem(name: "select", value: "state"),
                URLQueryItem(name: "level_id", value: "eq.\(levelID)"),
                URLQueryItem(name: "order", value: "updated_at.desc"),
                URLQueryItem(name: "limit", value: "1")
            ]
            let data = try await request(url: components.url!, method: "GET", body: nil, authenticated: true)
            let rows = try JSONDecoder().decode([CloudSessionRow].self, from: data)
            guard let state = rows.first?.state, Self.isValid(state) else { return nil }
            return state
        } catch {
            print("Cloud restore failed: \(error.localizedDescription)")
            return nil
        }
    }

    func submitLevelResult(levelID: String, mistakes: Int) async {
        guard defaults.string(forKey: accessTokenKey) != nil else { return }
        do {
            let body: [String: Any] = ["p_level_id": levelID, "p_mistakes": mistakes]
            _ = try await request(path: "/rest/v1/rpc/submit_level_result", method: "POST", body: body, authenticated: true)
        } catch {
            print("Result sync failed: \(error.localizedDescription)")
        }
    }

    private func deviceSessionID(userID: String, levelID: String) -> UUID {
        let key = "ceska-device-session-\(userID)-\(levelID)"
        if let stored = defaults.string(forKey: key), let id = UUID(uuidString: stored) {
            return id
        }
        let id = UUID()
        defaults.set(id.uuidString, forKey: key)
        return id
    }

    private func storeSession(_ data: Data) throws {
        let response = try JSONDecoder().decode(AuthSessionResponse.self, from: data)
        defaults.set(response.accessToken, forKey: accessTokenKey)
        if let refresh = response.refreshToken {
            defaults.set(refresh, forKey: refreshTokenKey)
        } else {
            defaults.removeObject(forKey: refreshTokenKey)
        }
        defaults.set(response.user.id, forKey: userIDKey)
        let expiry = response.expiresAt
            ?? Int(Date().timeIntervalSince1970) + (response.expiresIn ?? 3600)
        defaults.set(expiry, forKey: expiresAtKey)
    }

    private func clearSession() {
        defaults.removeObject(forKey: accessTokenKey)
        defaults.removeObject(forKey: refreshTokenKey)
        defaults.removeObject(forKey: userIDKey)
        defaults.removeObject(forKey: expiresAtKey)
    }

    private func refreshSessionIfNeeded() async throws {
        let expiry = defaults.integer(forKey: expiresAtKey)
        guard expiry > 0, expiry <= Int(Date().timeIntervalSince1970) + 60 else { return }
        guard let refresh = defaults.string(forKey: refreshTokenKey) else {
            clearSession()
            throw ServiceError.message("Přihlášení vypršelo. Přihlas se prosím znovu.")
        }
        let body: [String: Any] = ["refresh_token": refresh]
        let data = try await request(
            path: "/auth/v1/token?grant_type=refresh_token",
            method: "POST",
            body: body,
            authenticated: false
        )
        try storeSession(data)
    }

    private func request(path: String, method: String, body: [String: Any]?, authenticated: Bool) async throws -> Data {
        guard let url = URL(string: path, relativeTo: baseURL)?.absoluteURL else {
            throw ServiceError.message("Neplatná adresa Supabase API.")
        }
        return try await request(url: url, method: method, body: body, authenticated: authenticated)
    }

    private func request(url: URL, method: String, body: [String: Any]?, authenticated: Bool) async throws -> Data {
        if authenticated {
            try await refreshSessionIfNeeded()
        }
        var urlRequest = URLRequest(url: url)
        urlRequest.httpMethod = method
        urlRequest.setValue(apiKey, forHTTPHeaderField: "apikey")
        urlRequest.setValue("application/json", forHTTPHeaderField: "Accept")
        if authenticated, let token = defaults.string(forKey: accessTokenKey) {
            urlRequest.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        } else {
            urlRequest.setValue("Bearer \(apiKey)", forHTTPHeaderField: "Authorization")
        }
        if let body {
            urlRequest.setValue("application/json", forHTTPHeaderField: "Content-Type")
            urlRequest.httpBody = try JSONSerialization.data(withJSONObject: body)
        }
        let (data, response) = try await URLSession.shared.data(for: urlRequest)
        guard let http = response as? HTTPURLResponse else {
            throw ServiceError.message("Server nevrátil platnou HTTP odpověď.")
        }
        guard (200..<300).contains(http.statusCode) else {
            let apiError = try? JSONDecoder().decode(APIErrorResponse.self, from: data)
            let detail = apiError?.message ?? apiError?.msg ?? apiError?.errorDescription
                ?? String(data: data, encoding: .utf8)
                ?? "Neznámá chyba"
            throw ServiceError.message("Supabase (\(http.statusCode)): \(detail)")
        }
        return data
    }

    private static func isValid(_ state: GameState) -> Bool {
        state.board.count == GameEngine.size
            && state.board.allSatisfy { $0.count == GameEngine.size }
            && state.levelID.isEmpty == false
    }
}

private struct AuthSessionResponse: Decodable {
    let accessToken: String
    let refreshToken: String?
    let expiresIn: Int?
    let expiresAt: Int?
    let user: AuthUser

    enum CodingKeys: String, CodingKey {
        case accessToken = "access_token"
        case refreshToken = "refresh_token"
        case expiresIn = "expires_in"
        case expiresAt = "expires_at"
        case user
    }
}

private struct AuthUser: Decodable {
    let id: String
}

private struct APIErrorResponse: Decodable {
    let message: String?
    let msg: String?
    let errorDescription: String?

    enum CodingKeys: String, CodingKey {
        case message
        case msg
        case errorDescription = "error_description"
    }
}

private struct CloudSessionRow: Decodable {
    let state: GameState
}

private enum ServiceError: LocalizedError {
    case message(String)
    var errorDescription: String? {
        if case .message(let value) = self { return value }
        return nil
    }
}
