import { Button } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { Grid } from "@weft/components/layout/grid"
import { Section } from "@weft/components/layout/section"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import { Array, Match, Option } from "effect"
import { platformEntries, recipeSources } from "../../platform/platforms/platforms.constant.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformPreview } from "../../platform/platforms/platforms.view.ts"
import { getTheme, getThemeVars } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { mapVarsToInlineStyle } from "../theme-builder/customize.pure.map.ts"
import { effectUiUsage, reactUsage, themeConfigCode, tourSteps } from "./tour.constant.ts"
import { TourDef } from "./tour.define.ts"
import { type TourModel, TourMessageSchema } from "./tour.schema.ts"

const entry = platformEntries["button"]
const specimens = (entry?.showcase ?? []).slice(0, 3)

const getVars = (model: TourModel) => getThemeVars({ theme: getTheme({ name: model.theme }), mode: model.mode })

const getOverride = (platform: Platform) =>
  getRecipeFiles({ recipe: "button", platform, sources: recipeSources }).slice(0, 1)

const StepPills = TourDef.fragment((h, model: TourModel) =>
  HStack(h.div, { gap: "2", wrap: true }).children(
    ...tourSteps.map((step, index) =>
      Button(h, {
        size: "1",
        tone: Match.value(index === model.step).pipe(
          Match.when(true, () => "primary" as const),
          Match.orElse(() => "neutral" as const)
        ),
        pressed: index === model.step,
        onPress: TourMessageSchema.PickedStep({ step: index }),
        children: [Text(h.span, { tone: "muted", mono: true }).children(`${index + 1}`), ` ${step.title}`]
      })
    )
  )
)

const ThemePicker = TourDef.fragment((h, model: TourModel) =>
  HStack(h.div, { gap: "2", wrap: true, align: "center" }).children(
    ...themes.map((theme) =>
      Button(h, {
        size: "1",
        tone: Match.value(theme.name === model.theme).pipe(
          Match.when(true, () => "primary" as const),
          Match.orElse(() => "neutral" as const)
        ),
        pressed: theme.name === model.theme,
        onPress: TourMessageSchema.PickedTheme({ theme: theme.name }),
        children: theme.name
      })
    ),
    ...(["light", "dark"] as const).map((mode) =>
      Button(h, {
        size: "1",
        tone: Match.value(mode === model.mode).pipe(
          Match.when(true, () => "primary" as const),
          Match.orElse(() => "ghost" as const)
        ),
        pressed: mode === model.mode,
        onPress: TourMessageSchema.PickedMode({ mode }),
        children: mode
      })
    )
  )
)

const WebButtons = TourDef.fragment((h, model: TourModel) =>
  VStack(h.div, { gap: "3", align: "center" }).children(
    HStack(h.div, { gap: "2", wrap: true, justify: "center" }).children(
      Button(h, { tone: "primary", onPress: TourMessageSchema.Pressed(), children: "Save" }),
      Button(h, { tone: "neutral", children: "Cancel" }),
      Button(h, { tone: "danger", children: "Delete" })
    ),
    Text(h.p, { size: "1", tone: "muted" }).children(`Saves: ${model.presses}`)
  )
)

const Stage = TourDef.fragment((h, model: TourModel, platform: Platform) =>
  Section(h.div, { surface: "base", pad: "6" })
    .attr(
      "style",
      `${mapVarsToInlineStyle({ vars: getVars(model) })};height:100%;min-width:0;overflow:hidden;display:grid;place-items:center`
    )
    .attr("data-tour-stage", platform)
    .children(
      PlatformPreview(h, {
        platform,
        vars: getVars(model),
        name: "Button",
        entry,
        specimens,
        key: `tour-${platform}`,
        page: "button",
        web: () => WebButtons(h, model)
      })
    )
)

const zooms: Readonly<Record<Platform, string>> = { web: "1", terminal: "0.8", ios: "0.5", android: "0.5" }

const Scaled = TourDef.fragment((h, model: TourModel, platform: Platform) =>
  h.div.attr("style", `zoom:${zooms[platform]};min-width:0;height:100%`).children(Stage(h, model, platform))
)

const getCode = (model: TourModel, renderer: string) =>
  Match.value(model.step).pipe(
    Match.when(0, () => getRecipeFiles({ recipe: "button", platform: undefined, sources: recipeSources })),
    Match.when(1, () => [...getOverride("web"), ...getOverride("terminal"), ...getOverride("ios")]),
    Match.when(2, () => [{ name: "weft.config.ts", code: themeConfigCode }]),
    Match.orElse(() =>
      Match.value(renderer).pipe(
        Match.when("react", () => [
          { name: "actions.tsx", code: reactUsage },
          { name: "actions.ts", code: effectUiUsage }
        ]),
        Match.orElse(() => [
          { name: "actions.ts", code: effectUiUsage },
          { name: "actions.tsx", code: reactUsage }
        ])
      )
    )
  )

const Preview = TourDef.fragment((h, model: TourModel) =>
  Match.value(model.step).pipe(
    Match.when(1, () =>
      Grid(h.div, { columns: "3", gap: "3", stack: true }).children(
        ...(["web", "terminal", "ios"] as const).map((platform) => Scaled(h, model, platform))
      )
    ),
    Match.orElse(() => Stage(h, model, "web"))
  )
)

export const view = TourDef.view((h, model) => {
  const step = tourSteps[model.step] ?? tourSteps[0]!
  const files = getCode(model, h.props.renderer)
  return Section(h.section, { surface: "card" }).children(
    Section(h.div, { pad: "4", gap: "3", divided: true }).children(
      StepPills(h, model),
      HStack(h.div, { justify: "between", align: "start", gap: "4" }).children(
        Text(h.p).children(step.text),
        Button(h, { size: "1", tone: "ghost", onPress: TourMessageSchema.Restarted(), children: "Start over ↺" })
      ),
      ...Match.value(model.step).pipe(
        Match.when(2, () => [ThemePicker(h, model)]),
        Match.orElse(() => [])
      )
    ),
    Section(h.div, { pad: "4", gap: "4" }).children(
      Preview(h, model),
      Option.match(Array.head(files), {
        onNone: () => h.div,
        onSome: (first) =>
          CodeBlock(h, {
            key: `tour-code-${model.step}-${h.props.renderer}`,
            code: first.code,
            files,
            lineNumbers: true,
            collapsible: true
          })
      })
    )
  )
})
