// swift-tools-version: 5.9
import PackageDescription
import AppleProductTypes

let package = Package(
    name: "CeskaOsm",
    platforms: [.iOS("17.0")],
    products: [
        .iOSApplication(
            name: "Česká osmisměrka",
            targets: ["CeskaOsm"],
            bundleIdentifier: "cz.spokojenehry.ceskaosmismerka",
            teamIdentifier: "",
            displayVersion: "0.1.0",
            bundleVersion: "1",
            appIcon: .placeholder(icon: .pencil),
            accentColor: .presetColor(.blue),
            supportedDeviceFamilies: [.pad, .phone],
            supportedInterfaceOrientations: [.portrait, .landscapeLeft, .landscapeRight]
        )
    ],
    dependencies: [
        .package(url: "https://github.com/supabase/supabase-swift", from: "2.0.0")
    ],
    targets: [
        .executableTarget(
            name: "CeskaOsm",
            dependencies: [.product(name: "Supabase", package: "supabase-swift")],
            path: "Sources",
            resources: [.process("Resources")]
        )
    ]
)
