import { Accent, Font, Gray, Radius, Size, Spacing, Text, Tokens } from "../token/contract.token.ts"
import { defaultBackgrounds, grayScaleNames, radixAccentNames } from "../scale-generator/scale-generator.constant.ts"
import { getContrastColor, getGeneratedScales, getRadixScale } from "../scale-generator/scale-generator.pure.ts"
import { isHexColor } from "./customize.pure.predicate.ts"
import { mapVarsToThemeSource } from "@weft/design-system/theme-source"
import type { ThemeData } from "@weft/design-system/theme-schema"
import { Array, Match, Order, Predicate, Record } from "effect"
import type {
  Choices,
  GetControlsInput,
  GetCustomThemeSourceInput,
  GetOverridesInput,
  GetThemeVarsInput,
  Mode,
  Vars
} from "./customize.schema.ts"
export const getThemeVars = ({ theme, mode }: GetThemeVarsInput): Vars => ({
  ...theme.vars.base,
  ...Match.value(mode).pipe(
    Match.when("dark", () => theme.vars.modes["dark"]),
    Match.orElse(() => undefined)
  )
})

export interface ControlOption {
  readonly id: string
  readonly label: string
  readonly source: string
  readonly sample?: string
  readonly getSwatch?: (mode: Mode) => string
  readonly getVars: (mode: Mode) => Vars
}

const getVarName = (ref: string) => ref.slice(4, -1)

const getRefs = (group: object): ReadonlyArray<string> => Array.filter(Record.values(group), Predicate.isString)

const getLightVars = (theme: ThemeData) => getThemeVars({ theme, mode: "light" })

const getGroupVars = (vars: Vars, group: object): Vars =>
  Record.fromEntries(Array.map(getRefs(group), (ref) => [getVarName(ref), vars[getVarName(ref)] ?? ""]))

const getFontLabel = (theme: ThemeData, ref: string) =>
  (getLightVars(theme)[getVarName(ref)] ?? "").split(",")[0]!.replaceAll('"', "")

const accentStep = (step: number) => getVarName(Accent({ value: step as 1 }))
const grayStep = (step: number) => getVarName(Gray({ value: step as 1 }))

const composeScaleVars = (
  getStepVar: (step: number) => string,
  values: ReadonlyArray<string>,
  contrast?: string
): Vars =>
  Record.fromEntries([
    ...values.map((value, index) => [getStepVar(index + 1), value] as const),
    ...Match.value(contrast).pipe(
      Match.when(undefined, () => []),
      Match.orElse((color) => [[getVarName(Accent({ value: "contrast" })), color] as const])
    )
  ])

const composeRadixAccentVars = (name: string, mode: Mode): Vars => {
  const values = getRadixScale({ name, appearance: mode })
  return composeScaleVars(accentStep, values, getContrastColor({ color: values[8]! }))
}

const getGrayBase = (choices: Choices, vars: Vars, mode: Mode) =>
  Match.value(choices.gray).pipe(
    Match.when(
      (gray: string | null) => isHexColor({ value: gray }),
      (gray) => gray!
    ),
    Match.when(
      (gray: string | null) => (grayScaleNames as ReadonlyArray<string | null>).includes(gray),
      (gray) => getRadixScale({ name: gray!, appearance: mode })[8]!
    ),
    Match.orElse(() => vars[getVarName(Gray({ value: 9 }))] ?? "#8b8d98")
  )

const composeGeneratedVars = (choices: Choices, vars: Vars, mode: Mode): Vars => {
  if (!isHexColor({ value: choices.accent }) && !isHexColor({ value: choices.gray })) {
    return {}
  }
  const accentHex = Match.value(isHexColor({ value: choices.accent })).pipe(
    Match.when(true, () => choices.accent!),
    Match.orElse(() => "#000000")
  )
  const scales = getGeneratedScales({
    appearance: mode,
    accent: accentHex,
    gray: getGrayBase(choices, vars, mode),
    background: defaultBackgrounds[mode]
  })
  return {
    ...Match.value(isHexColor({ value: choices.accent })).pipe(
      Match.when(true, () => composeScaleVars(accentStep, scales.accent, scales.accentContrast)),
      Match.orElse(() => ({}))
    ),
    ...Match.value(isHexColor({ value: choices.gray })).pipe(
      Match.when(true, () => composeScaleVars(grayStep, scales.gray)),
      Match.orElse(() => ({}))
    )
  }
}

const sizeNames = ["Small", "Medium", "Large"]
const densityNames = ["Compact", "Regular", "Spacious"]

const getPixels = (value: string) => Number.parseFloat(value) || 0

const getByLength = (themes: ReadonlyArray<ThemeData>, ref: string) =>
  Array.dedupeWith(
    Array.sort(
      themes,
      Order.mapInput(Order.Number, (theme: ThemeData) => getPixels(getLightVars(theme)[getVarName(ref)] ?? ""))
    ),
    (a: ThemeData, b: ThemeData) => getLightVars(a)[getVarName(ref)] === getLightVars(b)[getVarName(ref)]
  )

export const getControls = ({ themes, theme }: GetControlsInput) => {
  const fullRadius = getLightVars(theme)[getVarName(Radius.Full)] ?? "9999px"
  return [
    {
      id: "accent" as const,
      title: "Accent",
      options: Array.map(radixAccentNames, (name): ControlOption => ({
        id: name,
        label: name,
        source: `Radix ${name}`,
        getSwatch: (mode) => getRadixScale({ name, appearance: mode })[8]!,
        getVars: (mode) => composeRadixAccentVars(name, mode)
      }))
    },
    {
      id: "gray" as const,
      title: "Gray",
      options: Array.map(grayScaleNames, (name): ControlOption => ({
        id: name,
        label: name,
        source: `Radix ${name}`,
        getSwatch: (mode) => getRadixScale({ name, appearance: mode })[8]!,
        getVars: (mode) => composeScaleVars(grayStep, getRadixScale({ name, appearance: mode }))
      }))
    },
    {
      id: "radius" as const,
      title: "Radius",
      options: [
        {
          id: "none",
          label: "None",
          source: "0",
          sample: "0px",
          getVars: () =>
            Record.fromEntries(
              Array.map(
                Array.filter(getRefs(Radius), (ref) => ref !== Radius.Full),
                (ref) => [getVarName(ref), "0px"]
              )
            )
        },
        ...Array.map(getByLength(themes, Radius.Control), (source, index): ControlOption => ({
          id: `radius-${getLightVars(source)[getVarName(Radius.Control)]}`,
          label: sizeNames[index] ?? `Size ${index + 1}`,
          source: "Radius.*",
          sample: getLightVars(source)[getVarName(Radius.Control)] ?? "",
          getVars: () => getGroupVars(getLightVars(source), Radius)
        })),
        {
          id: "full",
          label: "Full",
          source: "Radius.full",
          sample: fullRadius,
          getVars: () => ({
            [getVarName(Radius.Control)]: fullRadius,
            [getVarName(Radius.AvatarSquare)]: fullRadius,
            [getVarName(Radius.Container)]: "24px"
          })
        }
      ] satisfies ReadonlyArray<ControlOption>
    },
    {
      id: "sizing" as const,
      title: "Density",
      options: Array.map(getByLength(themes, Size.Control2), (source, index): ControlOption => ({
        id: `sizing-${getLightVars(source)[getVarName(Size.Control2)]}`,
        label: densityNames[index] ?? `Density ${index + 1}`,
        source: "Spacing + Size + Text",
        sample: `${getLightVars(source)[getVarName(Size.Control2)]} controls`,
        getVars: (mode) => {
          const vars = getThemeVars({ theme: source, mode })
          return { ...getGroupVars(vars, Spacing), ...getGroupVars(vars, Size), ...getGroupVars(vars, Text) }
        }
      }))
    },
    {
      id: "font" as const,
      title: "Body font",
      options: Array.map(themes, (source): ControlOption => ({
        id: `font-${getFontLabel(source, Font.Body)}`,
        label: getFontLabel(source, Font.Body),
        source: "Font.body",
        sample: getLightVars(source)[getVarName(Font.Body)] ?? "",
        getVars: () => ({ [getVarName(Font.Body)]: getLightVars(source)[getVarName(Font.Body)]! })
      }))
    },
    {
      id: "mono" as const,
      title: "Code font",
      options: Array.map(themes, (source): ControlOption => ({
        id: `mono-${getFontLabel(source, Font.Mono)}`,
        label: getFontLabel(source, Font.Mono),
        source: "Font.mono",
        sample: getLightVars(source)[getVarName(Font.Mono)] ?? "",
        getVars: () => ({ [getVarName(Font.Mono)]: getLightVars(source)[getVarName(Font.Mono)]! })
      }))
    }
  ]
}

const getScaledLength = (value: string, factor: number) =>
  Match.value(value.match(/^(-?[\d.]+)(px|rem)$/)).pipe(
    Match.when(null, () => value),
    Match.orElse(([, amount, unit]) => `${Math.round(Number(amount) * factor * 1000) / 1000}${unit}`)
  )

export const getOverrides = ({ choices, themes, theme, mode }: GetOverridesInput): Vars => {
  if (!choices.custom) {
    return {}
  }
  const picked = Array.reduce(getControls({ themes, theme }), {} as Vars, (vars, control) =>
    Match.value(control.options.find((option: ControlOption) => option.id === choices[control.id])).pipe(
      Match.when(undefined, () => vars),
      Match.orElse((option) => ({ ...vars, ...option.getVars(mode) }))
    )
  )
  const chosen = { ...picked, ...composeGeneratedVars(choices, getThemeVars({ theme, mode }), mode) }
  if (choices.scale === 100) {
    return chosen
  }
  const current = { ...getThemeVars({ theme, mode }), ...chosen }
  return {
    ...chosen,
    ...Record.fromEntries(
      Array.map([...getRefs(Spacing), ...getRefs(Size), ...getRefs(Text)], (ref) => [
        getVarName(ref),
        getScaledLength(current[getVarName(ref)] ?? "", choices.scale / 100)
      ])
    )
  }
}

export const getCustomThemeSource = ({
  choices,
  themes,
  theme,
  name,
  tokensImport
}: GetCustomThemeSourceInput): string => {
  const getVars = (mode: Mode) => ({
    ...getThemeVars({ theme, mode }),
    ...getOverrides({ choices: { ...choices, custom: true }, themes, theme, mode })
  })
  return mapVarsToThemeSource({
    tokens: Tokens,
    name,
    isDefault: true,
    vars: getVars("light"),
    modes: { dark: getVars("dark") },
    tokensImport
  })
}
