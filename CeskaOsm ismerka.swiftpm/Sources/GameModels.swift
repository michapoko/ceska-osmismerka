import Foundation

struct GameCatalog: Decodable {
    let title: String
    let subtitle: String
    let description: String
    let areas: [GameArea]
}

struct GameArea: Decodable, Identifiable {
    let id: String
    let chapter: Int
    let title: String
    let name: String
    let description: String
    let levels: [GameLevel]
}

struct GameLevel: Decodable, Identifiable, Hashable {
    let id: String
    let chapter: Int
    let sublevel: Int
    let title: String
    let name: String
    let mapLabel: String?
    let description: String
    let hint: String
    let words: [String]
    let x: Double?
    let y: Double?
    let labelSide: String?
}

struct CellPoint: Codable, Hashable {
    var row: Int
    var column: Int

    enum CodingKeys: String, CodingKey {
        case row = "r"
        case column = "c"
    }
}

struct FoundLine: Codable, Hashable {
    let start: CellPoint
    let end: CellPoint
}

struct GameState: Codable {
    var board: [[String]]
    var foundWords: [String]
    var mistakes: Int
    var lines: [FoundLine]
    var levelID: String
    var updatedAt: String

    enum CodingKeys: String, CodingKey {
        case board
        case foundWords = "found"
        case mistakes
        case lines
        case levelID = "levelId"
        case updatedAt
    }
}

enum SelectionResult: Equatable {
    case found
    case missed
    case invalid
    case alreadyFound
}
