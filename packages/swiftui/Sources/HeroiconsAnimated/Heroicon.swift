import SwiftUI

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
            KeyframeTrack(\.rotation) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .scale:
            KeyframeTrack(\.scale) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .translateX:
            KeyframeTrack(\.offsetX) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .translateY:
            KeyframeTrack(\.offsetY) {
              for (i, value) in animation.keyframes.enumerated() {
                CubicKeyframe(value, duration: animation.stepDuration)
              }
            }
          case .opacity:
            KeyframeTrack(\.opacity) {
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
