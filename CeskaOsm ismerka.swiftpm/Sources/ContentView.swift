import SwiftUI

struct ContentView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        NavigationStack {
            Group {
                if let catalog = store.catalog {
                    List {
                        Section {
                            VStack(alignment: .leading, spacing: 8) {
                                Text(catalog.title)
                                    .font(.largeTitle.bold())
                                Text(catalog.subtitle)
                                    .foregroundStyle(.secondary)
                                Text("\(catalog.areas.count) oblastí · \(catalog.areas.reduce(0) { $0 + $1.levels.count }) úrovní")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(.secondary)
                            }
                            .padding(.vertical, 8)
                        }

                        ForEach(catalog.areas) { area in
                            Section {
                                ForEach(area.levels) { level in
                                    NavigationLink(value: level) {
                                        VStack(alignment: .leading, spacing: 4) {
                                            Text(level.title)
                                                .font(.headline)
                                            Text(level.name)
                                                .font(.subheadline)
                                                .foregroundStyle(.secondary)
                                        }
                                        .padding(.vertical, 3)
                                    }
                                }
                            } header: {
                                Text(area.title)
                            } footer: {
                                Text(area.description)
                            }
                        }
                    }
                } else {
                    ContentUnavailableView(
                        "Katalog není dostupný",
                        systemImage: "books.vertical",
                        description: Text(store.errorMessage ?? "Zkus aplikaci znovu otevřít.")
                    )
                }
            }
            .navigationTitle("Osmisměrka")
            .navigationDestination(for: GameLevel.self) { level in
                GameScreen(level: level)
                    .environmentObject(store)
            }
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    NavigationLink {
                        AccountView()
                    } label: {
                        Label("Účet", systemImage: "person.crop.circle")
                    }
                }
            }
        }
        .tint(Color(red: 0.12, green: 0.27, blue: 0.43))
    }
}

private struct GameScreen: View {
    let level: GameLevel
    @EnvironmentObject private var store: GameStore
    @State private var dragStart: CellPoint?

    private let columns = Array(
        repeating: GridItem(.flexible(), spacing: 0),
        count: GameEngine.size
    )

    var body: some View {
        ScrollView {
            VStack(spacing: 14) {
                VStack(spacing: 4) {
                    Text("KAPITOLA \(level.chapter) · \(level.title)")
                        .font(.caption.weight(.bold))
                        .tracking(1.1)
                        .foregroundStyle(.secondary)
                    Text(level.name)
                        .font(.title2.bold())
                    if let state = store.currentState {
                        Text("NALEZENO \(state.foundWords.count)/\(level.words.count)   ·   CHYBNÉ TAHY \(state.mistakes)")
                            .font(.caption.monospaced().weight(.semibold))
                            .foregroundStyle(.secondary)
                    }
                }
                .frame(maxWidth: .infinity)

                GeometryReader { proxy in
                    let side = min(proxy.size.width, 560.0)
                    ZStack {
                        LazyVGrid(columns: columns, spacing: 0) {
                            ForEach(0..<(GameEngine.size * GameEngine.size), id: \.self) { index in
                                let row = index / GameEngine.size
                                let column = index % GameEngine.size
                                let letter = store.currentState?.board[safe: row]?[safe: column] ?? " "
                                Text(letter)
                                    .font(.system(size: max(12, side / 10 * 0.53), weight: .semibold, design: .rounded))
                                    .minimumScaleFactor(0.6)
                                    .lineLimit(1)
                                    .frame(
                                        width: side / CGFloat(GameEngine.size),
                                        height: side / CGFloat(GameEngine.size)
                                    )
                                    .background(Color(red: 0.98, green: 0.96, blue: 0.91))
                                    .overlay(Rectangle().stroke(Color(red: 0.78, green: 0.75, blue: 0.68), lineWidth: 0.45))
                            }
                        }
                        Canvas { context, canvasSize in
                            guard let state = store.currentState else { return }
                            let allLines = state.lines + (store.previewLine.map { [$0] } ?? [])
                            for line in allLines {
                                var path = Path()
                                path.move(to: CGPoint(
                                    x: (CGFloat(line.start.column) + 0.5) * canvasSize.width / 10,
                                    y: (CGFloat(line.start.row) + 0.5) * canvasSize.height / 10
                                ))
                                path.addLine(to: CGPoint(
                                    x: (CGFloat(line.end.column) + 0.5) * canvasSize.width / 10,
                                    y: (CGFloat(line.end.row) + 0.5) * canvasSize.height / 10
                                ))
                                context.stroke(
                                    path,
                                    with: .color(Color(red: 0.10, green: 0.25, blue: 0.43).opacity(0.72)),
                                    style: StrokeStyle(lineWidth: canvasSize.width / 10 * 0.58, lineCap: .round)
                                )
                            }
                        }
                        .allowsHitTesting(false)
                    }
                    .frame(width: side, height: side)
                    .clipShape(RoundedRectangle(cornerRadius: 8))
                    .contentShape(Rectangle())
                    .gesture(
                        DragGesture(minimumDistance: 0, coordinateSpace: .local)
                            .onChanged { value in
                                let point = cell(at: value.startLocation, side: side)
                                let current = cell(at: value.location, side: side)
                                if dragStart == nil { dragStart = point }
                                if let dragStart { store.setPreview(start: dragStart, end: current) }
                            }
                            .onEnded { value in
                                let start = dragStart ?? cell(at: value.startLocation, side: side)
                                let end = cell(at: value.location, side: side)
                                store.submit(start: start, end: end)
                                dragStart = nil
                            }
                    )
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                }
                .aspectRatio(1, contentMode: .fit)
                .padding(.horizontal, 4)

                HStack {
                    Text("HLEDEJ SLOVA")
                        .font(.caption.weight(.bold))
                        .tracking(1)
                    Spacer()
                    Button("Nová mřížka", systemImage: "arrow.clockwise") {
                        store.restart()
                    }
                    .font(.caption.weight(.semibold))
                }

                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], alignment: .leading, spacing: 8) {
                    ForEach(level.words, id: \.self) { word in
                        let found = store.currentState?.foundWords.contains(word) == true
                        HStack(spacing: 7) {
                            Image(systemName: found ? "checkmark.circle.fill" : "circle")
                                .foregroundStyle(found ? Color.green : Color.gray)
                            Text(word)
                                .font(.system(.subheadline, design: .rounded).weight(.medium))
                                .strikethrough(found)
                                .foregroundStyle(found ? Color.gray : Color.primary)
                            Spacer(minLength: 0)
                        }
                        .padding(.vertical, 3)
                    }
                }
                .padding(.bottom, 20)
            }
            .padding()
        }
        .navigationTitle(level.mapLabel ?? level.title)
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { store.start(level) }
        .alert("Úroveň dokončena!", isPresented: Binding(
            get: { store.completionStars != nil },
            set: { if !$0 { store.completionStars = nil } }
        )) {
            Button("Pokračovat", role: .cancel) { store.completionStars = nil }
        } message: {
            Text("Získáváš \(store.completionStars ?? 0) z 3 hvězdiček.")
        }
        .alert("Chyba", isPresented: Binding(
            get: { store.errorMessage != nil },
            set: { if !$0 { store.errorMessage = nil } }
        )) {
            Button("OK", role: .cancel) { store.errorMessage = nil }
        } message: {
            Text(store.errorMessage ?? "")
        }
    }

    private func cell(at point: CGPoint, side: CGFloat) -> CellPoint {
        let cellSize = side / CGFloat(GameEngine.size)
        return CellPoint(
            row: min(9, max(0, Int(point.y / cellSize))),
            column: min(9, max(0, Int(point.x / cellSize)))
        )
    }
}

private extension Array {
    subscript(safe index: Index) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}
