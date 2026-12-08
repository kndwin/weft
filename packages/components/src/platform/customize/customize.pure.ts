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

const getVarName = ({ ref }: { readonly ref: string }) => ref.slice(4, -1)

const getRefs = ({ group }: { readonly group: object }): ReadonlyArray<string> =>
  Array.filter(Record.values(group), Predicate.isString)

const getLightVars = ({ theme }: { readonly theme: ThemeData }) => getThemeVars({ theme, mode: "light" })

const getGroupVars = ({ vars, group }: { readonly vars: Vars; readonly group: object }): Vars =>
  Record.fromEntries(Array.map(getRefs({ group }), (ref) => [getVarName({ ref }), vars[getVarName({ ref })] ?? ""]))

const getFontLabel = ({ theme, ref }: { readonly theme: ThemeData; readonly ref: string }) =>
  (getLightVars({ theme })[getVarName({ ref })] ?? "").split(",")[0]!.replaceAll('"', "")

const getAccentStep = ({ step }: { readonly step: number }) => getVarName({ ref: Accent({ value: step as 1 }) })
const getGrayStep = ({ step }: { readonly step: number }) => getVarName({ ref: Gray({ value: step as 1 }) })

const composeScaleVars = ({
  getStepVar,
  values,
  contrast
}: {
  readonly getStepVar: (step: number) => string
  readonly values: ReadonlyArray<string>
  readonly contrast?: string
}): Vars =>
  Record.fromEntries([
    ...values.map((value, index) => [getStepVar(index + 1), value] as const),
    ...Match.value(contrast).pipe(
      Match.when(undefined, () => []),
      Match.orElse((color) => [[getVarName({ ref: Accent({ value: "contrast" }) }), color] as const])
    )
  ])

const composeRadixAccentVars = ({ name, mode }: { readonly name: string; readonly mode: Mode }): Vars => {
  const values = getRadixScale({ name, appearance: mode })
  return composeScaleVars({
    getStepVar: (step) => getAccentStep({ step }),
    values,
    contrast: getContrastColor({ color: values[8]! })
  })
}

const getGrayBase = ({
  choices,
  vars,
  mode
}: {
  readonly choices: Choices
  readonly vars: Vars
  readonly mode: Mode
}) =>
  Match.value(choices.gray).pipe(
    Match.when(
      (gray: string | null) => isHexColor({ value: gray }),
      (gray) => gray!
    ),
    Match.when(
      (gray: string | null) => (grayScaleNames as ReadonlyArray<string | null>).includes(gray),
      (gray) => getRadixScale({ name: gray!, appearance: mode })[8]!
    ),
    Match.orElse(() => vars[getVarName({ ref: Gray({ value: 9 }) })] ?? "#8b8d98")
  )

const composeGeneratedVars = ({
  choices,
  vars,
  mode
}: {
  readonly choices: Choices
  readonly vars: Vars
  readonly mode: Mode
}): Vars => {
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
    gray: getGrayBase({ choices, vars, mode }),
    background: defaultBackgrounds[mode]
  })
  return {
    ...Match.value(isHexColor({ value: choices.accent })).pipe(
      Match.when(true, () =>
        composeScaleVars({
          getStepVar: (step) => getAccentStep({ step }),
          values: scales.accent,
          contrast: scales.accentContrast
        })
      ),
      Match.orElse(() => ({}))
    ),
    ...Match.value(isHexColor({ value: choices.gray })).pipe(
      Match.when(true, () => composeScaleVars({ getStepVar: (step) => getGrayStep({ step }), values: scales.gray })),
      Match.orElse(() => ({}))
    )
  }
}

const sizeNames = ["Small", "Medium", "Large"]
const densityNames = ["Compact", "Regular", "Spacious"]

const getPixels = ({ value }: { readonly value: string }) => Number.parseFloat(value) || 0

const getByLength = ({ themes, ref }: { readonly themes: ReadonlyArray<ThemeData>; readonly ref: string }) =>
  Array.dedupeWith(
    Array.sort(
      themes,
      Order.mapInput(Order.Number, (theme: ThemeData) =>
        getPixels({ value: getLightVars({ theme })[getVarName({ ref })] ?? "" })
      )
    ),
    (a: ThemeData, b: ThemeData) =>
      getLightVars({ theme: a })[getVarName({ ref })] === getLightVars({ theme: b })[getVarName({ ref })]
  )

export const getControls = ({ themes, theme }: GetControlsInput) => {
  const fullRadius = getLightVars({ theme })[getVarName({ ref: Radius.Full })] ?? "9999px"
  return [
    {
      id: "accent" as const,
      title: "Accent",
      options: Array.map(radixAccentNames, (name): ControlOption => ({
        id: name,
        label: name,
        source: `Radix ${name}`,
        getSwatch: (mode) => getRadixScale({ name, appearance: mode })[8]!,
        getVars: (mode) => composeRadixAccentVars({ name, mode })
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
        getVars: (mode) =>
          composeScaleVars({
            getStepVar: (step) => getGrayStep({ step }),
            values: getRadixScale({ name, appearance: mode })
          })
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
                Array.filter(getRefs({ group: Radius }), (ref) => ref !== Radius.Full),
                (ref) => [getVarName({ ref }), "0px"]
              )
            )
        },
        ...Array.map(getByLength({ themes, ref: Radius.Control }), (source, index): ControlOption => ({
          id: `radius-${getLightVars({ theme: source })[getVarName({ ref: Radius.Control })]}`,
          label: sizeNames[index] ?? `Size ${index + 1}`,
          source: "Radius.*",
          sample: getLightVars({ theme: source })[getVarName({ ref: Radius.Control })] ?? "",
          getVars: () => getGroupVars({ vars: getLightVars({ theme: source }), group: Radius })
        })),
        {
          id: "full",
          label: "Full",
          source: "Radius.full",
          sample: fullRadius,
          getVars: () => ({
            [getVarName({ ref: Radius.Control })]: fullRadius,
            [getVarName({ ref: Radius.AvatarSquare })]: fullRadius,
            [getVarName({ ref: Radius.Container })]: "24px"
          })
        }
      ] satisfies ReadonlyArray<ControlOption>
    },
    {
      id: "sizing" as const,
      title: "Density",
      options: Array.map(getByLength({ themes, ref: Size.Control2 }), (source, index): ControlOption => ({
        id: `sizing-${getLightVars({ theme: source })[getVarName({ ref: Size.Control2 })]}`,
        label: densityNames[index] ?? `Density ${index + 1}`,
        source: "Spacing + Size + Text",
        sample: `${getLightVars({ theme: source })[getVarName({ ref: Size.Control2 })]} controls`,
        getVars: (mode) => {
          const vars = getThemeVars({ theme: source, mode })
          return {
            ...getGroupVars({ vars, group: Spacing }),
            ...getGroupVars({ vars, group: Size }),
            ...getGroupVars({ vars, group: Text })
          }
        }
      }))
    },
    {
      id: "font" as const,
      title: "Body font",
      options: Array.map(themes, (source): ControlOption => ({
        id: `font-${getFontLabel({ theme: source, ref: Font.Body })}`,
        label: getFontLabel({ theme: source, ref: Font.Body }),
        source: "Font.body",
        sample: getLightVars({ theme: source })[getVarName({ ref: Font.Body })] ?? "",
        getVars: () => ({
          [getVarName({ ref: Font.Body })]: getLightVars({ theme: source })[getVarName({ ref: Font.Body })]!
        })
      }))
    },
    {
      id: "mono" as const,
      title: "Code font",
      options: Array.map(themes, (source): ControlOption => ({
        id: `mono-${getFontLabel({ theme: source, ref: Font.Mono })}`,
        label: getFontLabel({ theme: source, ref: Font.Mono }),
        source: "Font.mono",
        sample: getLightVars({ theme: source })[getVarName({ ref: Font.Mono })] ?? "",
        getVars: () => ({
          [getVarName({ ref: Font.Mono })]: getLightVars({ theme: source })[getVarName({ ref: Font.Mono })]!
        })
      }))
    }
  ]
}

const getScaledLength = ({ value, factor }: { readonly value: string; readonly factor: number }) =>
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
  const chosen = { ...picked, ...composeGeneratedVars({ choices, vars: getThemeVars({ theme, mode }), mode }) }
  if (choices.scale === 100) {
    return chosen
  }
  const current = { ...getThemeVars({ theme, mode }), ...chosen }
  return {
    ...chosen,
    ...Record.fromEntries(
      Array.map([...getRefs({ group: Spacing }), ...getRefs({ group: Size }), ...getRefs({ group: Text })], (ref) => [
        getVarName({ ref }),
        getScaledLength({ value: current[getVarName({ ref })] ?? "", factor: choices.scale / 100 })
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
