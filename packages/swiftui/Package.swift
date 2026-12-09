// swift-tools-version: 5.9
import PackageDescription

let package = Package(
  name: "HeroiconsAnimated",
  platforms: [
    .iOS(.v17),
    .macOS(.v14),
    .watchOS(.v10),
    .tvOS(.v17),
  ],
  products: [
    .library(name: "HeroiconsAnimated", targets: ["HeroiconsAnimated"]),
  ],
  targets: [
    .target(name: "HeroiconsAnimated"),
  ]
)
