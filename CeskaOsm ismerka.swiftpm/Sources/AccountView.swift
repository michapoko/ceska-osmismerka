import SwiftUI
import WebKit

struct AccountView: View {
    @State private var email = ""
    @State private var code = ""
    @State private var codeRequested = false
    @State private var message = "Účty používají stejný Supabase projekt jako webová osmisměrka."
    @State private var isWorking = false
    @State private var captchaAction: CaptchaAction?

    var body: some View {
        Form {
            Section("Pokračovat jako host") {
                Text("Hostovský účet se uloží do stejného systému jako na webu. Rozehrané úrovně se pak mohou synchronizovat mezi zařízeními.")
                Button {
                    captchaAction = .guest
                } label: {
                    Label("Vytvořit / obnovit hostovský účet", systemImage: "person.crop.circle.badge.checkmark")
                }
                .disabled(isWorking)
            }

            Section("Stávající účet") {
                TextField("E-mail", text: $email)
                    .keyboardType(.emailAddress)
                    .textContentType(.emailAddress)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()

                if codeRequested {
                    TextField("Jednorázový kód", text: $code)
                        .keyboardType(.numberPad)
                        .textContentType(.oneTimeCode)
                    Button("Ověřit kód") {
                        Task { await verifyCode() }
                    }
                    .disabled(isWorking || code.isEmpty)
                } else {
                    Button("Poslat přihlašovací kód") {
                        captchaAction = .email
                    }
                    .disabled(isWorking || email.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                }
            }

            Section {
                Text(message)
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                if isWorking { ProgressView() }
            }

            Section {
                Button("Odhlásit") {
                    Task {
                        do {
                            try await SupabaseService.shared.signOut()
                            message = "Odhlášeno."
                            codeRequested = false
                        } catch {
                            message = error.localizedDescription
                        }
                    }
                }
                .foregroundStyle(.red)
            }
        }
        .navigationTitle("Účet a synchronizace")
        .sheet(item: $captchaAction) { action in
            TurnstileWebView { token in
                Task { await handleCaptcha(token, action: action) }
                captchaAction = nil
            }
            .ignoresSafeArea(edges: .bottom)
        }
    }

    private func handleCaptcha(_ token: String, action: CaptchaAction) async {
        isWorking = true
        defer { isWorking = false }
        do {
            switch action {
            case .guest:
                try await SupabaseService.shared.signInAsGuest(captchaToken: token)
                message = "Hostovský účet je připraven. Postup se může synchronizovat."
            case .email:
                try await SupabaseService.shared.requestEmailCode(
                    email.trimmingCharacters(in: .whitespacesAndNewlines),
                    captchaToken: token
                )
                codeRequested = true
                message = "Kód jsme poslali na zadanou e-mailovou adresu. Veřejná registrace zůstává vypnutá."
            }
        } catch {
            message = error.localizedDescription
        }
    }

    private func verifyCode() async {
        isWorking = true
        defer { isWorking = false }
        do {
            try await SupabaseService.shared.verifyEmailCode(
                email.trimmingCharacters(in: .whitespacesAndNewlines),
                code: code.trimmingCharacters(in: .whitespacesAndNewlines)
            )
            message = "Přihlášení proběhlo. Používáš stejný účet jako na webu."
            codeRequested = false
            code = ""
        } catch {
            message = error.localizedDescription
        }
    }
}

private enum CaptchaAction: String, Identifiable {
    case guest
    case email
    var id: String { rawValue }
}

private struct TurnstileWebView: UIViewRepresentable {
    let onToken: (String) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(onToken: onToken)
    }

    func makeUIView(context: Context) -> WKWebView {
        let controller = WKUserContentController()
        controller.add(context.coordinator, name: "turnstileToken")
        let configuration = WKWebViewConfiguration()
        configuration.userContentController = controller
        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.scrollView.isScrollEnabled = false
        webView.load(URLRequest(url: URL(string: "https://michapoko.github.io/ceska-osmismerka/native-captcha.html")!))
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKScriptMessageHandler {
        let onToken: (String) -> Void

        init(onToken: @escaping (String) -> Void) {
            self.onToken = onToken
        }

        func userContentController(
            _ userContentController: WKUserContentController,
            didReceive message: WKScriptMessage
        ) {
            guard let token = message.body as? String, !token.isEmpty, token != "expired" else { return }
            DispatchQueue.main.async { self.onToken(token) }
        }
    }
}
