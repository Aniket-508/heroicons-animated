import SwiftUI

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
