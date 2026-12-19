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
            displayVersion: "0.1.1",
            bundleVersion: "2",
            appIcon: .placeholder(icon: .pencil),
            accentColor: .presetColor(.blue),
            supportedDeviceFamilies: [.pad, .phone],
            supportedInterfaceOrientations: [.portrait, .landscapeLeft, .landscapeRight]
        )
    ],
    dependencies: [],
    targets: [
        .executableTarget(
            name: "CeskaOsm",
            dependencies: [],
            path: "Sources",
            resources: [.process("Resources")]
        )
    ]
)
