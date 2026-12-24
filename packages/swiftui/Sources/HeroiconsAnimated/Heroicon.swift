import SwiftUI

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
  /// Only the icons in `HeroiconStates.all` have more than idle.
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
        KeyframeTrack(\.rotation) {
          for value in keyframes(.rotate, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\.scale) {
          for value in keyframes(.scale, rest: 1) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\.offsetX) {
          for value in keyframes(.translateX, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\.offsetY) {
          for value in keyframes(.translateY, rest: 0) {
            CubicKeyframe(value, duration: stepDuration)
          }
        }
        KeyframeTrack(\.opacity) {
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
