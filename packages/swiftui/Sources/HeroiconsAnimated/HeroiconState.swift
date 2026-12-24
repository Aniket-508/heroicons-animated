import SwiftUI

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

/// Keyframes for any of the channels, all on the same `times` (evenly spaced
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

  /// A channel's value after `elapsed` seconds; its rest pose when nil.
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
    ([motion] + parts.map(\.motion)).compactMap { $0 }
  }
  var loops: Bool { motions.contains(where: \.loop) }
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

  @Environment(\.accessibilityReduceMotion) private var reduceMotion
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
