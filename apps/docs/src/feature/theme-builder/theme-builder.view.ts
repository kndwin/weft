import { Button } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import * as Tokens from "@weft/components/tokens"
import { Text } from "@weft/components/text"
import { Input } from "@weft/components/input"
import { Select } from "@weft/components/select"
import { ToggleGroup } from "@weft/components/toggle-group"
import { Match, Schema } from "effect"
import { getTheme, getThemeVars } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { ModeSchema } from "../../platform/theme/theme.schema.ts"
import { type ControlOption, getControls } from "@weft/components/customize"
import { customDefaults, scales } from "./theme-builder.constant.ts"
import { ThemeBuilderDef } from "./theme-builder.define.ts"
import { type Choices, ChoiceKeySchema } from "@weft/components/customize-schema"
import { isHexColor } from "@weft/components/customize-predicate"
import { ThemeBuilderMessageSchema } from "./theme-builder.schema.ts"

const ColorIdSchema = Schema.Literals(["accent", "gray"])
type ColorId = typeof ColorIdSchema.Type

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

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
      label: option.source,
      children: [
        ...Match.value(id).pipe(
          Match.when("radius", () => [RadiusIcon(option.sample ?? "0px")]),
          Match.orElse(() => [])
        ),
        Match.value(id === "font" || id === "mono").pipe(
          Match.when(true, () => h.span.attr("style", `font-family:${option.sample}`).children(option.label)),
          Match.orElse(() => option.label)
        )
      ]
    })
  const RadiusIcon = (radius: string) =>
    h.span
      .attr("aria-hidden", "true")
      .attr(
        "style",
        `display:inline-block;width:12px;height:12px;border-top:2px solid currentColor;border-left:2px solid currentColor;border-top-left-radius:${radius}`
      )
  const CustomColor = (id: ColorId) => {
    const value = Match.value(isHexColor({ value: choices[id] })).pipe(
      Match.when(true, () => choices[id]!),
      Match.orElse(() => customDefaults[id])
    )
    return HStack(h.label, { gap: "2", align: "center" }).children(
      Input(h, {
        element: h.input.attr("type", "color").attr("style", "width:48px;padding:2px"),
        value,
        label: `Custom ${id} colour`,
        onUpdate: (event) =>
          Match.value(isHexColor({ value: event.value })).pipe(
            Match.when(true, () => choose({ [id]: event.value })),
            Match.orElse(() => undefined)
          )
      }),
      Text(h.span, { size: "1", mono: true, tone: "muted" }).children(value)
    )
  }
  const ScaleStrip = (id: ColorId) =>
    h.div
      .attr(
        "style",
        `display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px;width:100%;max-width:${Tokens.Size.Field}`
      )
      .attr("aria-label", `${id} scale, steps 1 to 12`)
      .children(
        ...steps.map((step) =>
          h.span.attr("title", `${id} ${step}`).attr(
            "style",
            `height:24px;border-radius:3px;background:${Match.value(id).pipe(
              Match.when("accent", () => Tokens.Accent({ value: step })),
              Match.orElse(() => Tokens.Gray({ value: step }))
            )}`
          )
        )
      )
  const ColorControl = (id: ColorId, title: string, options: ReadonlyArray<ControlOption>) =>
    row(
      title,
      VStack(h.div, { gap: "2" }).children(
        Select(h, {
          key: `${id}-scale`,
          label: title,
          placeholder: `${theme} ${id}`,
          value: Match.value(isHexColor({ value: choices[id] })).pipe(
            Match.when(true, () => "custom"),
            Match.orElse(() => choices[id])
          ),
          items: [
            ...options.map((option) => ({
              value: option.id,
              label: option.label,
              color: option.getSwatch?.(mode)
            })),
            { value: "custom", label: "Custom colour" }
          ],
          onPick: ({ value }) =>
            Match.value(value).pipe(
              Match.when(null, () => undefined),
              Match.when("custom", () =>
                Match.value(isHexColor({ value: choices[id] })).pipe(
                  Match.when(true, () => undefined),
                  Match.orElse(() => choose({ [id]: customDefaults[id] }))
                )
              ),
              Match.orElse((picked) => choose({ [id]: picked }))
            )
        }),
        ...Match.value(isHexColor({ value: choices[id] })).pipe(
          Match.when(true, () => [CustomColor(id)]),
          Match.orElse(() => [])
        ),
        ScaleStrip(id)
      )
    )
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
        items: [
          ...themes.map((t) => ({
            value: t.name,
            label: t.name,
            color: getThemeVars({ theme: t, mode })["--accent-9"]
          })),
          { value: "custom", label: "custom" }
        ],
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
          Match.value(control.id).pipe(
            Match.when(Schema.is(ColorIdSchema), (id) => ColorControl(id, control.title, control.options)),
            Match.orElse((id) =>
              row(
                control.title,
                HStack(h.div, { gap: "2", wrap: true }).children(
                  ...control.options.map((option: ControlOption) => OptionButton(option, id))
                )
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
