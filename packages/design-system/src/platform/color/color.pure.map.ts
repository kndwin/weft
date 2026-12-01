import { Array, Match, Option } from "effect"
import type { MapCssColorToHexInput } from "./color.schema.ts"

const clamp = (n: number) => Math.min(1, Math.max(0, n))

const toHexByte = (n: number) =>
  Math.round(clamp(n) * 255)
    .toString(16)
    .padStart(2, "0")

const toHex = (r: number, g: number, b: number) => `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`

const gamma = (x: number) =>
  Match.value(x <= 0.0031308).pipe(
    Match.when(true, () => 12.92 * x),
    Match.orElse(() => 1.055 * x ** (1 / 2.4) - 0.055)
  )

const parseNumber = (part: string, scale: number) =>
  Match.value(part.endsWith("%")).pipe(
    Match.when(true, () => (Number.parseFloat(part) / 100) * scale),
    Match.orElse(() => Number.parseFloat(part))
  )

const argsOf = (color: string) =>
  color
    .slice(color.indexOf("(") + 1, color.lastIndexOf(")"))
    .replaceAll(",", " ")
    .split("/")
    .map((s) => s.trim().split(/\s+/))

const isTransparent = (alpha: ReadonlyArray<string> | undefined) =>
  alpha !== undefined && parseNumber(alpha[0] ?? "1", 1) === 0

const fromOklch = (color: string) => {
  const [[l = "0", c = "0", h = "0"] = [], alpha] = argsOf(color)
  if (isTransparent(alpha)) {
    return Option.none()
  }
  const L = parseNumber(l, 1)
  const C = parseNumber(c, 0.4)
  const H = (Number.parseFloat(h) * Math.PI) / 180
  const a = C * Math.cos(H)
  const b = C * Math.sin(H)
  const lms = [
    (L + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (L - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  ] as const
  return Option.some(
    toHex(
      gamma(4.0767416621 * lms[0] - 3.3077115913 * lms[1] + 0.2309699292 * lms[2]),
      gamma(-1.2684380046 * lms[0] + 2.6097574011 * lms[1] - 0.3413193965 * lms[2]),
      gamma(-0.0041960863 * lms[0] - 0.7034186147 * lms[1] + 1.707614701 * lms[2])
    )
  )
}

const fromRgb = (color: string) => {
  const [[r = "0", g = "0", b = "0", legacyAlpha] = [], alpha] = argsOf(color)
  const alphas = Array.getSomes([
    Option.fromUndefinedOr(alpha),
    Option.map(Option.fromUndefinedOr(legacyAlpha), (a) => [a])
  ])
  if (isTransparent(alphas[0])) {
    return Option.none()
  }
  return Option.some(toHex(parseNumber(r, 255) / 255, parseNumber(g, 255) / 255, parseNumber(b, 255) / 255))
}

const fromHex = (color: string) => {
  const digits = color.slice(1)
  const full = Match.value(digits.length <= 4).pipe(
    Match.when(true, () => [...digits].map((d) => d + d).join("")),
    Match.orElse(() => digits)
  )
  if (full.length === 8 && full.slice(6) === "00") {
    return Option.none()
  }
  return Option.some(`#${full.slice(0, 6).toLowerCase()}`)
}

export const mapCssColorToHex = ({ color }: MapCssColorToHexInput): Option.Option<string> => {
  const value = color.trim().toLowerCase()
  return Match.value(value).pipe(
    Match.when("transparent", () => Option.none()),
    Match.when(
      (v) => v.startsWith("#"),
      (v) => fromHex(v)
    ),
    Match.when(
      (v) => v.startsWith("oklch("),
      (v) => fromOklch(v)
    ),
    Match.when(
      (v) => v.startsWith("rgb"),
      (v) => fromRgb(v)
    ),
    Match.orElse(() => Option.none())
  )
}
