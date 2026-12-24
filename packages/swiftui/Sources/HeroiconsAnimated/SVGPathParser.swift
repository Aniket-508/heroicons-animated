import SwiftUI

/// Parses SVG path data (the `d` attribute) into a SwiftUI `Path`.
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
