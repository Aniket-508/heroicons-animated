/**
 * Generates the SwiftUI package (`HeroiconsAnimated`): a Swift Package Manager
 * library of animated Heroicons. Icons render as SwiftUI `Path`/shapes and
 * animate on tap (iOS) / hover (macOS) via SwiftUI keyframe animations.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";
import { CHANNELS, DRAWN_STATES, iconsWithStates } from "./lib/states";
import type { StateDrawing, StateMotion } from "./lib/states";

const PKG_DIR = path.join(process.cwd(), "packages/swiftui");
const SRC_DIR = path.join(PKG_DIR, "Sources/HeroiconsAnimated");

const swiftString = (s: string) =>
  `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;

const elementLiteral = ([tag, attrs]: Node): string => {
  if (tag === "circle") {
    return `.circle(cx: ${attrs.cx ?? "0"}, cy: ${attrs.cy ?? "0"}, r: ${attrs.r ?? "0"})`;
  }
  if (tag === "line") {
    return `.line(x1: ${attrs.x1 ?? "0"}, y1: ${attrs.y1 ?? "0"}, x2: ${attrs.x2 ?? "0"}, y2: ${attrs.y2 ?? "0"})`;
  }
  if (tag === "rect") {
    return `.rect(x: ${attrs.x ?? "0"}, y: ${attrs.y ?? "0"}, width: ${attrs.width ?? "0"}, height: ${attrs.height ?? "0"})`;
  }
  const kind = attrs.fill === "currentColor" ? "filled" : "path";
  return `.${kind}(${swiftString(attrs.d ?? "")})`;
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

const stateMotion = (motion: StateMotion): string => {
  const channels = CHANNELS.flatMap((channel) => {
    const values = motion[channel];
    return values ? [`${channel}: [${values.join(", ")}]`] : [];
  });
  return `HeroiconStateMotion(${[
    ...channels,
    `duration: ${motion.duration}`,
    ...(motion.delay ? [`delay: ${motion.delay}`] : []),
    ...(motion.loop ? ["loop: true"] : []),
    ...(motion.ease ? [`ease: .${motion.ease}`] : []),
  ].join(", ")})`;
};

const stateDrawing = ({ motion, notch, parts }: StateDrawing): string => {
  const list = parts.map(
    (part) =>
      `HeroiconStatePart(${[
        `d: ${swiftString(part.d)}`,
        ...(part.dashed ? ["dashed: true"] : []),
        ...(part.notched ? ["notched: true"] : []),
        ...(part.origin
          ? [`origin: CGPoint(x: ${part.origin[0]}, y: ${part.origin[1]})`]
          : []),
        ...(part.motion ? [`motion: ${stateMotion(part.motion)}`] : []),
      ].join(", ")})`
  );
  return `HeroiconStateDrawing(${[
    `parts: [${list.join(", ")}]`,
    ...(motion ? [`motion: ${stateMotion(motion)}`] : []),
    ...(notch
      ? [
          `notch: HeroiconStateNotch(cx: ${notch.cx}, cy: ${notch.cy}, r: ${notch.r})`,
        ]
      : []),
  ].join(", ")})`;
};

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
    let tokens = tokenize(data)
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
          if isFirst {
            path.move(to: point)
            start = point
            isFirst = false
          } else {
            path.addLine(to: point)
          }
          current = point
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

      // S and T only mirror the control point of a curve right before them.
      if !"CcSs".contains(command) { lastCubicControl = nil }
      if !"QqTt".contains(command) { lastQuadControl = nil }
    }

    return path
  }

  private static func tokenize(_ data: String) -> [String] {
    var tokens: [String] = []
    var current = ""
    var isArc = false
    var argument = 0
    func flush() {
      if !current.isEmpty {
        tokens.append(current)
        current = ""
        argument += 1
      }
    }
    for ch in data {
      if ch.isLetter {
        flush()
        tokens.append(String(ch))
        isArc = ch == "a" || ch == "A"
        argument = 0
      } else if ch == "-" || ch == "." || ch.isNumber {
        // A minus sign, or a second decimal point, starts a new number.
        if ch == "-" || (ch == "." && current.contains(".")) { flush() }
        current.append(ch)
        // An arc's flags are one digit each, with nothing required between them.
        if isArc, argument % 7 == 3 || argument % 7 == 4 { flush() }
      } else {
        flush()
      }
    }
    flush()
    return tokens
  }
}

private extension Path {
  mutating func addArc(from: CGPoint, to: CGPoint, rx radiusX: CGFloat, ry radiusY: CGFloat, rotation: CGFloat, largeArc: Bool, sweep: Bool) {
    // Convert endpoint arc to center parameterization, then to cubic curves.
    guard radiusX > 0, radiusY > 0 else {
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

    let x1ps = x1p * x1p
    let y1ps = y1p * y1p

    // Radii too small to reach both ends grow until they do.
    let grow = max(1, sqrt(x1ps / (radiusX * radiusX) + y1ps / (radiusY * radiusY)))
    let rx = radiusX * grow
    let ry = radiusY * grow
    let rxs = rx * rx
    let rys = ry * ry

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

    let startAngle = angle(CGPoint(x: 1, y: 0), u)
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
  /// A path painted in, without a stroke.
  case filled(String)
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

  /// What plays the icon by itself.
  public var trigger: HeroiconTrigger = .interaction
  /// What the icon shows. While it isn't idle, nothing else plays the icon.
  /// Only the icons in \`HeroiconStates.all\` have more than idle.
  public var state: HeroiconState = .idle

  @State private var plays = 0

  public init(
    _ data: HeroiconData,
    color: Color = .primary,
    size: CGFloat = 28,
    strokeWidth: CGFloat = 1.5,
    trigger: HeroiconTrigger = .interaction,
    state: HeroiconState = .idle
  ) {
    self.data = data
    self.color = color
    self.size = size
    self.strokeWidth = strokeWidth
    self.trigger = trigger
    self.state = state
  }

  @ViewBuilder
  public var body: some View {
    if let drawing = HeroiconStates.all[data.name]?[state] {
      HeroiconStateView(drawing: drawing, color: color, size: size, strokeWidth: strokeWidth)
        .id(state)
    } else {
      icon
    }
  }

  private var icon: some View {
    HeroiconFills(elements: data.elements)
      .fill(color)
      .overlay {
        HeroiconShape(elements: data.elements)
          .stroke(color, style: StrokeStyle(lineWidth: strokeWidth * scale, lineCap: .round, lineJoin: .round))
      }
      .frame(width: size, height: size)
      .keyframeAnimator(initialValue: HeroiconAnimationValues(), trigger: plays) { [scale] content, value in
        content
          .rotationEffect(.degrees(value.rotation))
          .scaleEffect(value.scale)
          .offset(x: value.offsetX * scale, y: value.offsetY * scale)
          .opacity(value.opacity)
      } keyframes: { _ in
        KeyframeTrack(\\.rotation) {
          for value in keyframes(.rotate, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\\.scale) {
          for value in keyframes(.scale, rest: 1) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\\.offsetX) {
          for value in keyframes(.translateX, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\\.offsetY) {
          for value in keyframes(.translateY, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\\.opacity) {
          for value in keyframes(.opacity, rest: 1) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
      }
      .contentShape(Rectangle())
      .onTapGesture { if trigger == .interaction { plays += 1 } }
      #if os(macOS)
      .onHover { hovering in if hovering, trigger == .interaction { plays += 1 } }
      #endif
      .onAppear { if trigger == .mount { plays += 1 } }
  }

  /// Points per unit of the icons' 24 by 24 drawings.
  private var scale: CGFloat { size / 24 }

  private var stepDuration: TimeInterval { data.animation?.stepDuration ?? 0 }

  /// A property's keyframes; only its rest value when the icon doesn't move it.
  private func keyframes(_ property: HeroiconAnimationProperty, rest: Double) -> [Double] {
    guard let animation = data.animation, animation.property == property else { return [rest] }
    return animation.keyframes
  }
}

struct HeroiconAnimationValues {
  var rotation: Double = 0
  var scale: Double = 1
  var offsetX: Double = 0
  var offsetY: Double = 0
  var opacity: Double = 1
}

/// The parts of an icon that are painted in.
struct HeroiconFills: Shape {
  let elements: [HeroiconElement]

  func path(in rect: CGRect) -> Path {
    var path = Path()
    for case .filled(let d) in elements {
      path.addPath(SVGPathParser.path(from: d))
    }
    return path.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
  }
}

/// The parts of an icon that are drawn as strokes.
struct HeroiconShape: Shape {
  let elements: [HeroiconElement]

  func path(in rect: CGRect) -> Path {
    var path = Path()
    for element in elements {
      switch element {
      case .path(let d):
        path.addPath(SVGPathParser.path(from: d))
      case .filled:
        continue
      case .circle(let cx, let cy, let r):
        path.addEllipse(in: CGRect(x: cx - r, y: cy - r, width: r * 2, height: r * 2))
      case .line(let x1, let y1, let x2, let y2):
        path.move(to: CGPoint(x: x1, y: y1))
        path.addLine(to: CGPoint(x: x2, y: y2))
      case .rect(let x, let y, let width, let height):
        path.addRect(CGRect(x: x, y: y, width: width, height: height))
      }
    }
    return path.applying(CGAffineTransform(scaleX: rect.width / 24, y: rect.height / 24))
  }
}
`
  );

  // HeroiconState.swift (what the icons with states show)
  writeFileSync(
    path.join(SRC_DIR, "HeroiconState.swift"),
    `import SwiftUI

/// What the thing an icon stands for is doing.
public enum HeroiconState: String, Sendable {
  case idle
  case waiting
  case working
  case failed
  case done
}

/// What plays an icon by itself.
public enum HeroiconTrigger: Sendable {
  /// A tap, or the pointer entering on macOS.
  case interaction
  /// Once, as soon as the icon appears.
  case mount
  case none
}

enum HeroiconStateEase: Sendable {
  case linear
  case easeInOut
  case easeOut

  func callAsFunction(_ t: Double) -> Double {
    switch self {
    case .linear: return t
    case .easeInOut: return t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)
    case .easeOut: return 1 - (1 - t) * (1 - t)
    }
  }
}

/// Keyframes for any of the channels, all on the same \`times\` (evenly spaced
/// when empty). The last keyframe is the rest pose, which reduced motion shows.
struct HeroiconStateMotion: Sendable {
  var rotate: [Double] = []
  var x: [Double] = []
  var y: [Double] = []
  var scaleX: [Double] = []
  var scaleY: [Double] = []
  var opacity: [Double] = []
  /// How much of the stroke is drawn, 0 to 1.
  var draw: [Double] = []
  var times: [Double] = []
  var duration: Double
  var delay: Double = 0
  var loop = false
  var ease = HeroiconStateEase.easeInOut

  /// A channel's value after \`elapsed\` seconds; its rest pose when nil.
  func sample(_ values: [Double], rest: Double, at elapsed: Double?) -> Double {
    guard let first = values.first, let final = values.last else { return rest }
    guard let elapsed else { return final }
    var progress = (elapsed - delay) / duration
    if progress <= 0 { return first }
    if loop {
      progress -= progress.rounded(.down)
    } else if progress >= 1 {
      return final
    }
    let last = values.count - 1
    func time(_ index: Int) -> Double {
      times.isEmpty ? Double(index) / Double(last) : times[index]
    }
    var index = 0
    while index < last - 1, progress >= time(index + 1) { index += 1 }
    let t = (progress - time(index)) / (time(index + 1) - time(index))
    return values[index] + (values[index + 1] - values[index]) * ease(min(1, max(0, t)))
  }
}

struct HeroiconStatePart: Sendable {
  var d: String
  var dashed = false
  /// Whether the drawing's notch is cut out of it.
  var notched = false
  /// The pivot of its rotation and scale.
  var origin = CGPoint(x: 12, y: 12)
  var motion: HeroiconStateMotion?
}

struct HeroiconStateNotch: Sendable {
  var cx: Double
  var cy: Double
  var r: Double
}

struct HeroiconStateDrawing: Sendable {
  var parts: [HeroiconStatePart]
  /// The whole icon's motion, around its centre.
  var motion: HeroiconStateMotion?
  /// A circle kept clear around the mark.
  var notch: HeroiconStateNotch?

  private var motions: [HeroiconStateMotion] {
    ([motion] + parts.map(\\.motion)).compactMap { $0 }
  }
  var loops: Bool { motions.contains(where: \\.loop) }
  /// Seconds until everything that plays once has played.
  var length: Double { motions.map { $0.delay + $0.duration }.max() ?? 0 }
}

/// Draws an icon in a state, and plays its motion.
@available(iOS 17.0, macOS 14.0, watchOS 10.0, tvOS 17.0, *)
struct HeroiconStateView: View {
  let drawing: HeroiconStateDrawing
  let color: Color
  let size: CGFloat
  let strokeWidth: CGFloat

  @Environment(\\.accessibilityReduceMotion) private var reduceMotion
  @State private var start = Date()
  @State private var isOver = false

  var body: some View {
    TimelineView(.animation(paused: isOver || reduceMotion)) { timeline in
      Canvas { context, _ in
        let elapsed = isOver || reduceMotion ? nil : timeline.date.timeIntervalSince(start)
        draw(in: context, at: elapsed)
      }
    }
    .frame(width: size, height: size)
    .task {
      guard !drawing.loops else { return }
      try? await Task.sleep(for: .seconds(drawing.length))
      if !Task.isCancelled { isOver = true }
    }
  }

  private func draw(in context: GraphicsContext, at elapsed: Double?) {
    var whole = context
    whole.scaleBy(x: size / 24, y: size / 24)
    move(&whole, by: drawing.motion, around: CGPoint(x: 12, y: 12), at: elapsed)
    for part in drawing.parts {
      var layer = whole
      move(&layer, by: part.motion, around: part.origin, at: elapsed)
      if part.notched, let notch = drawing.notch {
        var clear = Path(CGRect(x: -12, y: -12, width: 48, height: 48))
        clear.addEllipse(
          in: CGRect(x: notch.cx - notch.r, y: notch.cy - notch.r, width: notch.r * 2, height: notch.r * 2)
        )
        layer.clip(to: clear, style: FillStyle(eoFill: true))
      }
      var path = SVGPathParser.path(from: part.d)
      if let motion = part.motion, !motion.draw.isEmpty {
        let drawn = motion.sample(motion.draw, rest: 1, at: elapsed)
        if drawn <= 0 { continue }
        path = path.trimmedPath(from: 0, to: drawn)
      }
      layer.stroke(
        path,
        with: .color(color),
        style: StrokeStyle(
          lineWidth: strokeWidth,
          lineCap: .round,
          lineJoin: .round,
          dash: part.dashed ? [1.5, 3] : []
        )
      )
    }
  }

  private func move(
    _ context: inout GraphicsContext,
    by motion: HeroiconStateMotion?,
    around origin: CGPoint,
    at elapsed: Double?
  ) {
    guard let motion else { return }
    context.opacity *= motion.sample(motion.opacity, rest: 1, at: elapsed)
    context.translateBy(
      x: motion.sample(motion.x, rest: 0, at: elapsed) + origin.x,
      y: motion.sample(motion.y, rest: 0, at: elapsed) + origin.y
    )
    context.rotate(by: .degrees(motion.sample(motion.rotate, rest: 0, at: elapsed)))
    context.scaleBy(
      x: motion.sample(motion.scaleX, rest: 1, at: elapsed),
      y: motion.sample(motion.scaleY, rest: 1, at: elapsed)
    )
    context.translateBy(x: -origin.x, y: -origin.y)
  }
}
`
  );

  // HeroiconStates.swift (generated drawings)
  writeFileSync(
    path.join(SRC_DIR, "HeroiconStates.swift"),
    `import CoreGraphics

/// Generated drawings of the icons with states, by icon name.
enum HeroiconStates {
  static let all: [String: [HeroiconState: HeroiconStateDrawing]] = [
${iconsWithStates(icons)
  .map(
    ({ icon }) =>
      `    ${swiftString(icon.name)}: ${icon.name.replaceAll("-", "_")},`
  )
  .join("\n")}
  ]

${iconsWithStates(icons)
  .map(
    ({ drawings, icon }) =>
      `  private static let ${icon.name.replaceAll("-", "_")}: [HeroiconState: HeroiconStateDrawing] = [
${DRAWN_STATES.map((state) => `    .${state}: ${stateDrawing(drawings[state])},`).join("\n")}
  ]`
  )
  .join("\n\n")}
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
${icons.map((i) => `    ${swiftString(i.name)}: ${i.name.replaceAll("-", "_")},`).join("\n")}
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
.package(url: "https://github.com/Aniket-508/heroicons-animated.git", from: "1.0.0")
\`\`\`

## Usage

\`\`\`swift
import SwiftUI
import HeroiconsAnimated

struct ContentView: View {
  var body: some View {
    Heroicon(Heroicons.beaker, color: .orange, size: 32, strokeWidth: 2.5)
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
