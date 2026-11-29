import { Button } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Swatch } from "@weft/components/swatch"
import { Text } from "@weft/components/text"
import { Input } from "@weft/components/input"
import { Select } from "@weft/components/select"
import { ToggleGroup } from "@weft/components/toggle-group"
import { Match, Schema } from "effect"
import { getTheme } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"
import { type ControlOption, getControls } from "@weft/components/customize"
import { customDefaults, scales } from "./theme-builder.constant.ts"
import { ThemeBuilderDef } from "./theme-builder.define.ts"
import { type Choices, ChoiceKeySchema } from "@weft/components/CustomizeSchema"
import { isHexColor } from "@weft/components/customize-predicate"
import { ThemeBuilderMessageSchema } from "./theme-builder.schema.ts"

const isColor = (id: string) => id === "accent" || id === "gray"

export const view = ThemeBuilderDef.view((h) => {
  const { theme, mode, choices } = h.props
  const choose = (patch: Partial<Choices>) =>
    ThemeBuilderMessageSchema.PressedChoice({ choices: { ...choices, ...patch, custom: true } })
  const row = (title: string, content: ReturnType<(typeof h)["div"]["class"]>) =>
    VStack(h.section, { gap: "2" }).children(Text(h.h3, { size: "2", weight: "semibold" }).children(title), content)
  const OptionButton = (option: ControlOption, id: (typeof ChoiceKeySchema.literals)[number]) =>
    Button(h, {
      size: "1",
      pressed: choices[id] === option.id,
      onPress: choose({ [id]: option.id }),
      label: Match.value(isColor(id)).pipe(
        Match.when(true, () => option.label),
        Match.orElse(() => option.source)
      ),
      children: [
        ...Match.value(option.getSwatch).pipe(
          Match.when(undefined, () => []),
          Match.orElse((getSwatch) => [Swatch(h.span, { color: getSwatch(mode), size: "1", round: true })])
        ),
        ...Match.value(isColor(id)).pipe(
          Match.when(true, () => []),
          Match.orElse(() => [
            Match.value(id === "font" || id === "mono").pipe(
              Match.when(true, () => h.span.attr("style", `font-family:${option.sample}`).children(option.label)),
              Match.orElse(() =>
                Match.value(id === "radius" && option.sample !== undefined).pipe(
                  Match.when(true, () => `${option.label} · ${option.sample}`),
                  Match.orElse(() => option.label)
                )
              )
            )
          ])
        )
      ]
    })
  const CustomColor = (id: "accent" | "gray") => {
    const value = Match.value(isHexColor({ value: choices[id] })).pipe(
      Match.when(true, () => choices[id]!),
      Match.orElse(() => customDefaults[id])
    )
    return HStack(h.label, { gap: "2", align: "center" }).children(
      Input(h, {
        element: h.input.attr("type", "color"),
        value,
        label: `Custom ${id} colour`,
        onUpdate: (event) =>
          Match.value(isHexColor({ value: event.value })).pipe(
            Match.when(true, () => choose({ [id]: event.value })),
            Match.orElse(() => undefined)
          )
      }),
      Text(h.span, { size: "1", mono: true, tone: "muted" }).children(
        Match.value(isHexColor({ value: choices[id] })).pipe(
          Match.when(true, () => value),
          Match.orElse(() => "Custom")
        )
      )
    )
  }
  return VStack(h.div, { gap: "6" }).children(
    HStack(h.div, { justify: "between", align: "center", gap: "2" }).children(
      Text(h.h2, { size: "4", weight: "semibold" }).children("Theme"),
      Button(h, {
        tone: "ghost",
        size: "1",
        onPress: ThemeBuilderMessageSchema.PressedClose(),
        label: "Close",
        children: "✕"
      })
    ),
    VStack(h.div, { gap: "2" }).children(
      Select(h, {
        key: "theme",
        label: "Theme",
        value: Match.value(choices.custom).pipe(
          Match.when(true, () => "custom"),
          Match.orElse(() => theme)
        ),
        items: [...themes.map((t) => ({ value: t.name, label: t.name })), { value: "custom", label: "custom" }],
        onPick: ({ value }) =>
          Match.value(value).pipe(
            Match.when(null, () => undefined),
            Match.orElse((picked) => ThemeBuilderMessageSchema.PressedTheme({ theme: picked }))
          )
      }),
      HStack(h.div).children(
        ToggleGroup(h, {
          key: "mode",
          label: "Mode",
          size: "1",
          items: ModeSchema.literals.map((m) => ({
            value: m,
            label: Match.value(m).pipe(
              Match.when("light", () => "☀ Light"),
              Match.orElse(() => "☾ Dark")
            )
          })),
          value: [mode],
          onToggle: ({ value }) =>
            Match.value(value[0]).pipe(
              Match.when(Schema.is(ModeSchema), (m) => ThemeBuilderMessageSchema.PressedMode({ mode: m })),
              Match.orElse(() => undefined)
            )
        })
      )
    ),
    ...Match.value(choices.custom).pipe(
      Match.when(false, () => []),
      Match.orElse(() => [
        ...getControls({ themes, theme: getTheme({ name: theme }) }).map((control) =>
          row(
            control.title,
            HStack(h.div, { gap: "2", wrap: true }).children(
              Button(h, {
                size: "1",
                pressed: choices[control.id] === null,
                onPress: choose({ [control.id]: null }),
                children: "Default"
              }),
              ...control.options.map((option) => OptionButton(option, control.id)),
              ...Match.value(control.id).pipe(
                Match.when("accent", () => [CustomColor("accent")]),
                Match.when("gray", () => [CustomColor("gray")]),
                Match.orElse(() => [])
              )
            )
          )
        ),
        row(
          "Scale",
          HStack(h.div).children(
            ToggleGroup(h, {
              key: "scale",
              label: "Scale",
              size: "1",
              items: scales.map((s) => ({ value: String(s), label: `${s}%` })),
              value: [String(choices.scale)],
              onToggle: ({ value }) =>
                Match.value(scales.find((s) => String(s) === value[0])).pipe(
                  Match.when(undefined, () => undefined),
                  Match.orElse((scale) => choose({ scale }))
                )
            })
          )
        ),
        Button(h, { size: "1", fill: true, onPress: ThemeBuilderMessageSchema.PressedReset(), children: "Reset" })
      ])
    )
  )
})
