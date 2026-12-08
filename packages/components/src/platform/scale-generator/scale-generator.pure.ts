import * as RadixColors from "@radix-ui/colors"
import BezierEasing from "bezier-easing"
import Color from "colorjs.io"
import { Array, Match } from "effect"
import { accentScaleNames, darkModeEasing, grayScaleNames, lightModeEasing } from "./scale-generator.constant.ts"
import type {
  Appearance,
  GeneratedScales,
  GetContrastColorInput,
  GetGeneratedScalesInput,
  GetRadixScaleInput
} from "./scale-generator.schema.ts"

type Scale = ReadonlyArray<Color>
type Easing = readonly [number, number, number, number]

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

const palette = RadixColors as unknown as Record<string, Record<string, string>>

const getRadixValues = ({ name, suffix }: { readonly name: string; readonly suffix: string }): ReadonlyArray<string> =>
  steps.map((step) => palette[`${name}${suffix}`]?.[`${name}${step}`] ?? "#000000")

const getSuffix = ({ appearance, p3 }: { readonly appearance: Appearance; readonly p3: boolean }) =>
  `${Match.value(appearance).pipe(
    Match.when("dark", () => "Dark"),
    Match.orElse(() => "")
  )}${Match.value(p3).pipe(
    Match.when(true, () => "P3"),
    Match.orElse(() => "")
  )}`

const getReferenceScales = ({
  names,
  appearance
}: {
  readonly names: ReadonlyArray<string>
  readonly appearance: Appearance
}): Record<string, Scale> =>
  Object.fromEntries(
    names.map((name) => [
      name,
      getRadixValues({ name, suffix: getSuffix({ appearance, p3: true }) }).map((value) => new Color(value).to("oklch"))
    ])
  )

const getHex = ({ color }: { readonly color: Color }) => {
  const hex = color.to("srgb").toString({ format: "hex" })
  return Match.value(hex.length).pipe(
    Match.when(4, () => `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`),
    Match.orElse(() => hex)
  )
}

const getTextColor = ({ background }: { readonly background: Color }) => {
  const white = new Color("oklch", [1, 0, 0])
  if (Math.abs(white.contrastAPCA(background)) < 40) {
    const [, chroma, hue] = background.coords
    return new Color("oklch", [0.25, Math.max(0.08 * chroma, 0.04), hue])
  }
  return white
}

const getStep9Colors = ({ scale, base }: { readonly scale: Scale; readonly base: Color }): readonly [Color, Color] => {
  if (base.deltaEOK(scale[0]!) * 100 < 25) {
    return [scale[8]!, getTextColor({ background: scale[8]! })]
  }
  return [base, getTextColor({ background: base })]
}

const getButtonHoverColor = ({ source, scale }: { readonly source: Color; readonly scale: Scale }) => {
  const [lightness, chroma, hue] = source.coords
  const hover = new Color("oklch", [
    Match.value(lightness > 0.4).pipe(
      Match.when(true, () => lightness - 0.03 / (lightness + 0.1)),
      Match.orElse(() => lightness + 0.03 / (lightness + 0.1))
    ),
    Match.value(lightness > 0.4 && !Number.isNaN(hue)).pipe(
      Match.when(true, () => chroma * 0.93),
      Match.orElse(() => chroma)
    ),
    hue
  ])
  const closest = Array.reduce(scale, scale[0]!, (best, color) =>
    Match.value(hover.deltaEOK(color) < hover.deltaEOK(best)).pipe(
      Match.when(true, () => color),
      Match.orElse(() => best)
    )
  )
  hover.coords[1] = closest.coords[1]
  hover.coords[2] = closest.coords[2]
  return hover
}

const getTransposedProgression = ({
  to,
  values,
  curve
}: {
  readonly to: number
  readonly values: ReadonlyArray<number>
  readonly curve: Easing
}) => {
  const ease = BezierEasing(...curve)
  const last = values.length - 1
  const diff = values[0]! - to
  return values.map((value, index) => value - diff * ease(1 - index / last))
}

const isGray = ({ name }: { readonly name: string }) => (grayScaleNames as ReadonlyArray<string>).includes(name)

const getMixRatio = ({ a, b, c }: { readonly a: number; readonly b: number; readonly c: number }) => {
  const cosA = (b ** 2 + c ** 2 - a ** 2) / (2 * b * c)
  const cosB = (a ** 2 + c ** 2 - b ** 2) / (2 * a * c)
  const tanC1 = cosA / Math.sin(Math.acos(cosA))
  const tanC2 = cosB / Math.sin(Math.acos(cosB))
  return Math.max(0, tanC1 / tanC2) * 0.5
}

const getClosestScales = ({ source, scales }: { readonly source: Color; readonly scales: Record<string, Scale> }) => {
  const ranked = Object.entries(scales)
    .flatMap(([name, scale]) => scale.map((color) => ({ name, color, distance: source.deltaEOK(color) })))
    .toSorted((a, b) => a.distance - b.distance)
  const unique = ranked.filter((entry, index) => index === ranked.findIndex((other) => other.name === entry.name))
  const allGray = unique.every((entry) => isGray({ name: entry.name }))
  if (allGray || !isGray({ name: unique[0]!.name })) {
    return unique
  }
  return [unique[0]!, ...unique.slice(1).filter((entry) => !isGray({ name: entry.name }))]
}

const getScaleFromColor = ({
  source,
  scales,
  background
}: {
  readonly source: Color
  readonly scales: Record<string, Scale>
  readonly background: Color
}): Array<Color> => {
  const [first, second] = getClosestScales({ source, scales })
  const ratio = getMixRatio({
    a: second!.distance,
    b: first!.distance,
    c: first!.color.deltaEOK(second!.color)
  })
  const scaleA = scales[first!.name]!
  const scaleB = scales[second!.name]!
  const scale = steps.map((_, index) => new Color(Color.mix(scaleA[index]!, scaleB[index]!, ratio)).to("oklch"))
  const base = scale.toSorted((a, b) => source.deltaEOK(a) - source.deltaEOK(b))[0]!
  const ratioC = source.coords[1] / base.coords[1]
  scale.forEach((color) => {
    color.coords[1] = Math.min(source.coords[1] * 1.5, color.coords[1] * ratioC)
    color.coords[2] = source.coords[2]
  })
  const backgroundL = Math.max(0, Math.min(1, background.coords[0]))
  if (scale[0]!.coords[0] > 0.5) {
    const lightness = getTransposedProgression({
      to: backgroundL,
      values: [1, ...scale.map((color) => color.coords[0])],
      curve: lightModeEasing
    }).slice(1)
    scale.forEach((color, index) => {
      color.coords[0] = lightness[index]!
    })
    return scale
  }
  const ratioL = backgroundL / scale[0]!.coords[0]
  const metaRatio = (ratioL - 1) * (1.5 / 0.5)
  const ease = darkModeEasing.map((value) =>
    Match.value(ratioL).pipe(
      Match.when(
        (r: number) => r > 1.5,
        () => 0
      ),
      Match.when(
        (r: number) => r > 1,
        () => Math.max(0, value * (1 - metaRatio))
      ),
      Match.orElse(() => value)
    )
  ) as unknown as Easing
  const lightness = getTransposedProgression({
    to: background.coords[0],
    values: scale.map((color) => color.coords[0]),
    curve: ease
  })
  scale.forEach((color, index) => {
    color.coords[0] = lightness[index]!
  })
  return scale
}

export const getGeneratedScales = ({
  appearance,
  accent,
  gray,
  background
}: GetGeneratedScalesInput): GeneratedScales => {
  const allScales = getReferenceScales({ names: [...grayScaleNames, ...accentScaleNames], appearance })
  const grayScales = getReferenceScales({ names: grayScaleNames, appearance })
  const backgroundColor = new Color(background).to("oklch")
  const grayScale = getScaleFromColor({
    source: new Color(gray).to("oklch"),
    scales: grayScales,
    background: backgroundColor
  })
  const accentBase = new Color(accent).to("oklch")
  const accentBaseHex = getHex({ color: accentBase })
  const accentScale = Match.value(accentBaseHex === "#000000" || accentBaseHex === "#ffffff").pipe(
    Match.when(true, () => grayScale.map((color) => color.clone())),
    Match.orElse(() => getScaleFromColor({ source: accentBase, scales: allScales, background: backgroundColor }))
  )
  const [step9, contrast] = getStep9Colors({ scale: accentScale, base: accentBase })
  accentScale[8] = step9
  accentScale[9] = getButtonHoverColor({ source: step9, scale: accentScale })
  const textChroma = Math.max(accentScale[8]!.coords[1], accentScale[7]!.coords[1])
  accentScale[10]!.coords[1] = Math.min(textChroma, accentScale[10]!.coords[1])
  accentScale[11]!.coords[1] = Math.min(textChroma, accentScale[11]!.coords[1])
  return {
    accent: accentScale.map((color) => getHex({ color })),
    accentContrast: getHex({ color: contrast }),
    gray: grayScale.map((color) => getHex({ color })),
    background: getHex({ color: backgroundColor })
  }
}

export const getRadixScale = ({ name, appearance }: GetRadixScaleInput): ReadonlyArray<string> =>
  getRadixValues({ name, suffix: getSuffix({ appearance, p3: false }) })

export const getContrastColor = ({ color }: GetContrastColorInput): string =>
  getHex({ color: getTextColor({ background: new Color(color).to("oklch") }) })
