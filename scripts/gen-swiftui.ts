/**
 * Generates the SwiftUI package (`HeroiconsAnimated`): a Swift Package Manager
 * library of animated Heroicons. Icons render as SwiftUI `Path`/shapes and
 * animate on tap (iOS) / hover (macOS) via SwiftUI keyframe animations.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/swiftui");
const SRC_DIR = path.join(PKG_DIR, "Sources/HeroiconsAnimated");

const swiftString = (s: string) =>
  `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;

const elementLiteral = ([tag, attrs]: Node): string => {
  if (tag === "path") return `.path(${swiftString(attrs.d ?? "")})`;
  if (tag === "circle") {
    return `.circle(cx: ${attrs.cx ?? "0"}, cy: ${attrs.cy ?? "0"}, r: ${attrs.r ?? "0"})`;
  }
  if (tag === "line") {
    return `.line(x1: ${attrs.x1 ?? "0"}, y1: ${attrs.y1 ?? "0"}, x2: ${attrs.x2 ?? "0"}, y2: ${attrs.y2 ?? "0"})`;
  }
  if (tag === "rect") {
    return `.rect(x: ${attrs.x ?? "0"}, y: ${attrs.y ?? "0"}, width: ${attrs.width ?? "0"}, height: ${attrs.height ?? "0"})`;
  }
  return `.path(${swiftString(attrs.d ?? "")})`;
};

const propEnum = (prop: string) =>
  ({
    rotate: ".rotate",
    scale: ".scale",
    x: ".translateX",
    translateX: ".translateX",
    y: ".translateY",
    translateY: ".translateY",
    opacity: ".opacity",
    pathLength: ".opacity",
  })[prop] ?? ".scale";

const main = () => {
  const icons = loadIcons();

  rmSync(PKG_DIR, { recursive: true, force: true });
  mkdirSync(SRC_DIR, { recursive: true });

  // Package.swift
  writeFileSync(
    path.join(PKG_DIR, "Package.swift"),
    `// swift-tools-version: 5.9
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
`
  );

  // SVGPathParser.swift
  writeFileSync(
    path.join(SRC_DIR, "SVGPathParser.swift"),
    `import SwiftUI

/// Parses SVG path data (the \`d\` attribute) into a SwiftUI \`Path\`.
///
/// Supports the commands used by Heroicons: M/m, L/l, H/h, V/v, C/c, S/s,
/// Q/q, T/t, A/a and Z/z.
public enum SVGPathParser {
  public static func path(from data: String) -> Path {
    var path = Path()
    var tokens = tokenize(data)
    var index = 0

    var current = CGPoint.zero
    var start = CGPoint.zero
    var lastCubicControl: CGPoint?
    var lastQuadControl: CGPoint?

    func numbers(_ count: Int) -> [CGFloat] {
      var result: [CGFloat] = []
      while result.count < count && index < tokens.count {
        if let value = Double(tokens[index]) {
          result.append(CGFloat(value))
          index += 1
        } else {
          break
        }
      }
      return result
    }

    func reflect(_ point: CGPoint, over control: CGPoint) -> CGPoint {
      CGPoint(x: 2 * point.x - control.x, y: 2 * point.y - control.y)
    }

    while index < tokens.count {
      let token = tokens[index]
      guard token.rangeOfCharacter(from: .letters) != nil, token.count == 1 else {
        // A bare number without a command is invalid in our icon set.
        index += 1
        continue
      }

      let command = token
      index += 1

      switch command {
      case "M", "m":
        var isFirst = true
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(2)
          guard n.count == 2 else { break }
          var point = CGPoint(x: n[0], y: n[1])
          if command == "m" { point = CGPoint(x: current.x + n[0], y: current.y + n[1]) }
          if isFirst { path.move(to: point); isFirst = false } else { path.addLine(to: point) }
          current = point
          start = current
        }
      case "L", "l":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(2)
          guard n.count == 2 else { break }
          var point = CGPoint(x: n[0], y: n[1])
          if command == "l" { point = CGPoint(x: current.x + n[0], y: current.y + n[1]) }
          path.addLine(to: point)
          current = point
        }
      case "H", "h":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(1)
          guard n.count == 1 else { break }
          let x = command == "h" ? current.x + n[0] : n[0]
          let point = CGPoint(x: x, y: current.y)
          path.addLine(to: point)
          current = point
        }
      case "V", "v":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(1)
          guard n.count == 1 else { break }
          let y = command == "v" ? current.y + n[0] : n[0]
          let point = CGPoint(x: current.x, y: y)
          path.addLine(to: point)
          current = point
        }
      case "C", "c":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(6)
          guard n.count == 6 else { break }
          let c1 = command == "c"
            ? CGPoint(x: current.x + n[0], y: current.y + n[1])
            : CGPoint(x: n[0], y: n[1])
          let c2 = command == "c"
            ? CGPoint(x: current.x + n[2], y: current.y + n[3])
            : CGPoint(x: n[2], y: n[3])
          let end = command == "c"
            ? CGPoint(x: current.x + n[4], y: current.y + n[5])
            : CGPoint(x: n[4], y: n[5])
          path.addCurve(to: end, control1: c1, control2: c2)
          lastCubicControl = c2
          current = end
        }
      case "S", "s":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(4)
          guard n.count == 4 else { break }
          let c1 = lastCubicControl.map { reflect(current, over: $0) } ?? current
          let c2 = command == "s"
            ? CGPoint(x: current.x + n[0], y: current.y + n[1])
            : CGPoint(x: n[0], y: n[1])
          let end = command == "s"
            ? CGPoint(x: current.x + n[2], y: current.y + n[3])
            : CGPoint(x: n[2], y: n[3])
          path.addCurve(to: end, control1: c1, control2: c2)
          lastCubicControl = c2
          current = end
        }
      case "Q", "q":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(4)
          guard n.count == 4 else { break }
          let control = command == "q"
            ? CGPoint(x: current.x + n[0], y: current.y + n[1])
            : CGPoint(x: n[0], y: n[1])
          let end = command == "q"
            ? CGPoint(x: current.x + n[2], y: current.y + n[3])
            : CGPoint(x: n[2], y: n[3])
          path.addQuadCurve(to: end, control: control)
          lastQuadControl = control
          current = end
        }
      case "T", "t":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(2)
          guard n.count == 2 else { break }
          let control = lastQuadControl.map { reflect(current, over: $0) } ?? current
          let end = command == "t"
            ? CGPoint(x: current.x + n[0], y: current.y + n[1])
            : CGPoint(x: n[0], y: n[1])
          path.addQuadCurve(to: end, control: control)
          lastQuadControl = control
          current = end
        }
      case "A", "a":
        while index < tokens.count, let _ = Double(tokens[index]) {
          let n = numbers(7)
          guard n.count == 7 else { break }
          let rx = abs(n[0])
          let ry = abs(n[1])
          let rotation = n[2]
          let largeArc = n[3] != 0
          let sweep = n[4] != 0
          let end = command == "a"
            ? CGPoint(x: current.x + n[5], y: current.y + n[6])
            : CGPoint(x: n[5], y: n[6])
          path.addArc(from: current, to: end, rx: rx, ry: ry, rotation: rotation, largeArc: largeArc, sweep: sweep)
          current = end
        }
      case "Z", "z":
        path.closeSubpath()
        current = start
      default:
        break
      }
    }

    return path
  }

  private static func tokenize(_ data: String) -> [String] {
    var tokens: [String] = []
    var current = ""
    func flush() {
      if !current.isEmpty {
        tokens.append(current)
        current = ""
      }
    }
    for ch in data {
      if ch.isLetter {
        flush()
        tokens.append(String(ch))
      } else if ch == "-" || ch == "." || ch.isNumber {
        if ch == "-" { flush() }
        current.append(ch)
      } else if ch == " " || ch == "," || ch == "\\n" || ch == "\\t" {
        flush()
      }
    }
    flush()
    return tokens
  }
}

private extension Path {
  mutating func addArc(from: CGPoint, to: CGPoint, rx: CGFloat, ry: CGFloat, rotation: CGFloat, largeArc: Bool, sweep: Bool) {
    // Convert endpoint arc to center parameterization, then to cubic curves.
    guard rx > 0, ry > 0 else {
      addLine(to: to)
      return
    }

    let phi = rotation * .pi / 180
    let cosPhi = cos(phi)
    let sinPhi = sin(phi)

    let dx = (from.x - to.x) / 2
    let dy = (from.y - to.y) / 2
    let x1p = cosPhi * dx + sinPhi * dy
    let y1p = -sinPhi * dx + cosPhi * dy

    var rxs = rx * rx
    var rys = ry * ry
    let x1ps = x1p * x1p
    let y1ps = y1p * y1p

    var lambda = x1ps / rxs + y1ps / rys
    if lambda > 1 {
      let scale = sqrt(lambda)
      rxs *= scale
      rys *= scale
    }

    let sign = largeArc != sweep ? 1.0 : -1.0
    let numerator = rxs * rys - rxs * y1ps - rys * x1ps
    let denominator = rxs * y1ps + rys * x1ps
    let coef = denominator == 0 ? 0 : sign * sqrt(max(0, numerator / denominator))
    let cxp = coef * (rx / ry) * y1p
    let cyp = coef * (-(ry / rx)) * x1p

    let cx = cosPhi * cxp - sinPhi * cyp + (from.x + to.x) / 2
    let cy = sinPhi * cxp + cosPhi * cyp + (from.y + to.y) / 2

    func angle(_ u: CGPoint, _ v: CGPoint) -> CGFloat {
      let dot = u.x * v.x + u.y * v.y
      let len = sqrt((u.x * u.x + u.y * u.y) * (v.x * v.x + v.y * v.y))
      let acos = acos(max(-1, min(1, dot / (len == 0 ? 1 : len))))
      return u.x * v.y - u.y * v.x < 0 ? -acos : acos
    }

    let u = CGPoint(x: (x1p - cxp) / rx, y: (y1p - cyp) / ry)
    let v = CGPoint(x: (-x1p - cxp) / rx, y: (-y1p - cyp) / ry)

    var startAngle = angle(CGPoint(x: 1, y: 0), u)
    var deltaAngle = angle(u, v)
    if !sweep && deltaAngle > 0 { deltaAngle -= 2 * .pi }
    if sweep && deltaAngle < 0 { deltaAngle += 2 * .pi }

    let segments = max(1, Int(ceil(abs(deltaAngle) / (.pi / 2))))

    for i in 0..<segments {
      let a1 = startAngle + deltaAngle * CGFloat(i) / CGFloat(segments)
      let a2 = startAngle + deltaAngle * CGFloat(i + 1) / CGFloat(segments)
      let alpha = (4.0 / 3.0) * tan((a2 - a1) / 4)

      let p0 = CGPoint(
        x: cx + rx * cosPhi * cos(a1) - ry * sinPhi * sin(a1),
        y: cy + rx * sinPhi * cos(a1) + ry * cosPhi * sin(a1)
      )
      let p3 = CGPoint(
        x: cx + rx * cosPhi * cos(a2) - ry * sinPhi * sin(a2),
        y: cy + rx * sinPhi * cos(a2) + ry * cosPhi * sin(a2)
      )
      let c1 = CGPoint(
        x: p0.x + alpha * (-rx * cosPhi * sin(a1) - ry * sinPhi * cos(a1)),
        y: p0.y + alpha * (-rx * sinPhi * sin(a1) + ry * cosPhi * cos(a1))
      )
      let c2 = CGPoint(
        x: p3.x - alpha * (-rx * cosPhi * sin(a2) - ry * sinPhi * cos(a2)),
        y: p3.y - alpha * (-rx * sinPhi * sin(a2) + ry * cosPhi * cos(a2))
      )
      addCurve(to: p3, control1: c1, control2: c2)
    }
  }
}
`
  );

  // HeroiconData.swift
  writeFileSync(
    path.join(SRC_DIR, "HeroiconData.swift"),
    `import SwiftUI

public enum HeroiconAnimationProperty: String, Sendable {
  case rotate
  case scale
  case translateX
  case translateY
  case opacity
}

public struct HeroiconAnimation: Sendable {
  public let property: HeroiconAnimationProperty
  public let keyframes: [Double]
  public let duration: TimeInterval

  public init(property: HeroiconAnimationProperty, keyframes: [Double], duration: TimeInterval) {
    self.property = property
    self.keyframes = keyframes
    self.duration = duration
  }

  var stepDuration: TimeInterval {
    keyframes.count > 1 ? duration / Double(keyframes.count - 1) : duration
  }
}

public enum HeroiconElement: Sendable {
  case path(String)
  case circle(cx: Double, cy: Double, r: Double)
  case line(x1: Double, y1: Double, x2: Double, y2: Double)
  case rect(x: Double, y: Double, width: Double, height: Double)
}

public struct HeroiconData: Sendable {
  public let name: String
  public let elements: [HeroiconElement]
  public let animation: HeroiconAnimation?

  public init(name: String, elements: [HeroiconElement], animation: HeroiconAnimation?) {
    self.name = name
    self.elements = elements
    self.animation = animation
  }
}
`
  );

  // Heroicon.swift (the view)
  writeFileSync(
    path.join(SRC_DIR, "Heroicon.swift"),
    `import SwiftUI

/// The animated Heroicon view.
@available(iOS 17.0, macOS 14.0, watchOS 10.0, tvOS 17.0, *)
public struct Heroicon: View {
  public let data: HeroiconData
  public var color: Color = .primary
  public var size: CGFloat = 28
  public var strokeWidth: CGFloat = 1.5

  @State private var trigger = 0

  public init(_ data: HeroiconData, color: Color = .primary, size: CGFloat = 28, strokeWidth: CGFloat = 1.5) {
    self.data = data
    self.color = color
    self.size = size
    self.strokeWidth = strokeWidth
  }

  public var body: some View {
    shape
      .stroke(color, style: StrokeStyle(lineWidth: strokeWidth, lineCap: .round, lineJoin: .round))
      .frame(width: size, height: size)
      .keyframeAnimator(initialValue: HeroiconAnimationValues(), trigger: trigger) { content, value in
        content
          .rotationEffect(.degrees(value.rotation))
          .scaleEffect(value.scale)
          .offset(x: value.offsetX, y: value.offsetY)
          .opacity(value.opacity)
      } keyframes: { _ in
        if let animation = data.animation {
          switch animation.property {
          case .rotate:
            KeyframeTrack(\\.rotation) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .scale:
            KeyframeTrack(\\.scale) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .translateX:
            KeyframeTrack(\\.offsetX) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .translateY:
            KeyframeTrack(\\.offsetY) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .opacity:
            KeyframeTrack(\\.opacity) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          }
        }
      }
      .contentShape(Rectangle())
      .onTapGesture { trigger += 1 }
      #if os(macOS)
      .onHover { hovering in if hovering { trigger += 1 } }
      #endif
  }

  private var shape: some Shape {
    HeroiconShape(elements: data.elements)
  }
}

struct HeroiconAnimationValues {
  var rotation: Double = 0
  var scale: Double = 1
  var offsetX: Double = 0
  var offsetY: Double = 0
  var opacity: Double = 1
}

struct HeroiconShape: Shape {
  let elements: [HeroiconElement]

  func path(in rect: CGRect) -> Path {
    var path = Path()
    for element in elements {
      switch element {
      case .path(let d):
        path.addPath(SVGPathParser.path(from: d))
      case .circle(let cx, let cy, let r):
        path.addEllipse(in: CGRect(x: cx - r, y: cy - r, width: r * 2, height: r * 2))
      case .line(let x1, let y1, let x2, let y2):
        path.move(to: CGPoint(x: x1, y: y1))
        path.addLine(to: CGPoint(x: x2, y: y2))
      case .rect(let x, let y, let width, let height):
        path.addRect(CGRect(x: x, y: y, width: width, height: height))
      }
    }
    return path
  }
}
`
  );

  // Heroicons.swift (generated catalog)
  const entries = icons
    .map((icon) => {
      const elements = icon.node.map(elementLiteral).join(",\n    ");
      const anim = `HeroiconAnimation(property: ${propEnum(icon.animation.prop)}, keyframes: ${JSON.stringify(icon.animation.keyframes)}, duration: ${icon.animation.duration})`;
      return `  public static let ${icon.name.replaceAll("-", "_")}: HeroiconData = HeroiconData(
    name: ${swiftString(icon.name)},
    elements: [
    ${elements}
    ],
    animation: ${anim}
  )`;
    })
    .join("\n\n");

  writeFileSync(
    path.join(SRC_DIR, "Heroicons.swift"),
    `import SwiftUI

/// Generated catalog of all animated Heroicons.
public enum Heroicons {
${entries}

  /// All icons keyed by name.
  public static let all: [String: HeroiconData] = [
${icons.map((i) => `    ${swiftString(i.name)}: .${i.name.replaceAll("-", "_")},`).join("\n")}
  ]
}
`
  );

  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# HeroiconsAnimated (SwiftUI)

Animated [Heroicons](https://heroicons.com) for SwiftUI, powered by SwiftUI
keyframe animations. Icons render as stroke-based \`Shape\`s and animate on tap
(iOS/watchOS/tvOS) or hover (macOS).

## Installation

Add the package via Xcode (File → Add Packages) or \`Package.swift\`:

\`\`\`swift
.package(url: "https://github.com/heroicons-animated/heroicons-animated.git", from: "1.0.0")
\`\`\`

## Usage

\`\`\`swift
import SwiftUI
import HeroiconsAnimated

struct ContentView: View {
  var body: some View {
    Heroicon(.beaker, color: .orange, size: 32, strokeWidth: 2.5)
  }
}
\`\`\`

Icons are available as \`Heroicons.beaker\`, \`Heroicons.heart\`, etc., or via
\`Heroicons.all["beaker"]\`.

## License

MIT
`
  );

  console.log(`Generated swiftui package: ${icons.length} icons`);
};

main();
