import { Button } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { Grid } from "@weft/components/layout/grid"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Menu } from "@weft/components/menu"
import { Text } from "@weft/components/text"
import type { Input } from "@effect/ui/View"
import { Array, Match, Option, Order, Schema } from "effect"
import { examples, reactExamples } from "../../platform/example/registry.constant.ts"
import { platformEntries, platformTabs, recipeSources } from "../../platform/platforms/platforms.constant.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import { type Platform, PlatformSchema } from "../../platform/platforms/platforms.schema.ts"
import { PlatformPreview } from "../../platform/platforms/platforms.view.ts"
import { ReactExamplePreview } from "../../platform/react-preview/react-preview.command.ts"
import { getTheme, getThemeVars } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { PlatformMark } from "../../platform/ui/brand.view.ts"
import { mapVarsToInlineStyle } from "../theme-builder/customize.pure.map.ts"
import { tourFolder, tourKinds, tourLead, tourRecipes, tourTemplate, tourTitle } from "./tour.constant.ts"
import { TourDef } from "./tour.define.ts"
import { type TourModel, TourMessageSchema } from "./tour.schema.ts"

const entry = platformEntries[tourTemplate]
const border = "1px solid var(--gray-6)"

const zooms: Readonly<Record<Platform, string>> = { web: "1", terminal: "0.9", ios: "0.75", android: "0.75" }

const getVars = (model: TourModel) => getThemeVars({ theme: getTheme({ name: model.theme }), mode: model.mode })

const getFiles = (recipe: string, platform: Platform) =>
  Array.sort(
    getRecipeFiles({ recipe, platform, sources: recipeSources }),
    Order.mapInput(Order.Boolean, (file: { readonly name: string }) => file.name === `${recipe}.component.recipe.ts`)
  )

const Pick = TourDef.fragment((h, active: boolean, label: string, onPress: typeof TourMessageSchema.Type) =>
  Button(h, {
    size: "1",
    tone: Match.value(active).pipe(
      Match.when(true, () => "primary" as const),
      Match.orElse(() => "ghost" as const)
    ),
    pressed: active,
    onPress,
    children: label
  })
)

const PlatformPicker = TourDef.fragment((h, model: TourModel) =>
  Menu(h, {
    key: "tour-platform",
    size: "1",
    open: model.platformMenu,
    onOpenChange: ({ open }) => TourMessageSchema.ChangedPlatformMenu({ open }),
    onPick: ({ value }) =>
      Option.getOrUndefined(
        Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), (platform) =>
          TourMessageSchema.PickedPlatform({ platform })
        )
      ),
    trigger: [
      PlatformMark(h, h.props.platform),
      platformTabs.find((tab) => tab.value === h.props.platform)?.label ?? "Web"
    ],
    icon: (value) => PlatformMark(h, value).attr("style", "flex:none;margin-inline-end:0.5em"),
    items: platformTabs.map(({ value, label }) => ({ value, label }))
  })
)

const Controls = TourDef.fragment((h, model: TourModel) =>
  HStack(h.div, { gap: "1", wrap: true, align: "center" }).children(
    ...themes.map((theme) =>
      Pick(h, theme.name === model.theme, theme.name, TourMessageSchema.PickedTheme({ theme: theme.name }))
    ),
    Text(h.span, { tone: "muted" }).children("·"),
    ...(["light", "dark"] as const).map((mode) =>
      Pick(h, mode === model.mode, mode, TourMessageSchema.PickedMode({ mode }))
    )
  )
)

const Cell = TourDef.fragment(
  (h, header: Input<typeof TourMessageSchema.Type, never>, content: Input<typeof TourMessageSchema.Type, never>) =>
    VStack(h.div, { gap: "3" })
      .attr("style", "padding:16px;min-width:0;box-shadow:0 0 0 1px var(--gray-6)")
      .children(header, content)
)

const Web = TourDef.fragment((h) =>
  Match.value(h.props.renderer).pipe(
    Match.when("react", () =>
      Option.match(Option.fromNullishOr(reactExamples.find((e) => e.page === tourTemplate)), {
        onNone: () => h.div,
        onSome: (example) => h.div.onMount(ReactExamplePreview({ id: example.id }))
      })
    ),
    Match.orElse(() =>
      Option.match(Option.fromNullishOr(examples.find((e) => e.page === tourTemplate)), {
        onNone: () => h.div,
        onSome: (example) => h.div.children(example.component(h, { key: `tour-${example.id}` }))
      })
    )
  )
)

const Stage = TourDef.fragment((h, model: TourModel) =>
  h.div
    .attr("data-tour-stage", h.props.platform)
    .attr(
      "style",
      `${mapVarsToInlineStyle({ vars: getVars(model) })};flex:1;display:grid;place-items:center;background:var(--gray-2);border-radius:var(--radius-3,8px);padding:24px 16px;min-width:0;min-height:560px;overflow:hidden`
    )
    .children(
      h.div.attr("style", `zoom:${zooms[h.props.platform]};max-width:100%`).children(
        PlatformPreview(h, {
          platform: h.props.platform,
          vars: getVars(model),
          name: "Login",
          entry,
          specimens: entry?.showcase ?? [],
          page: tourTemplate,
          key: `tour-${h.props.platform}`,
          web: () => Web(h)
        })
      )
    )
)

const getTree = (platform: Platform) =>
  tourRecipes.flatMap((recipe) =>
    Array.reverse(getFiles(recipe, platform)).map((file) => ({
      ...file,
      kind: tourKinds[/\.component\.recipe(\.\w+)?\.ts$/.exec(file.name)?.[1] ?? ""] ?? "recipe"
    }))
  )

const getSelected = (model: TourModel, platform: Platform) => {
  const tree = getTree(platform)
  return Option.getOrUndefined(
    Option.orElse(
      Array.findFirst(tree, (file) => file.name === model.file),
      () => Array.findFirst(tree, (file) => file.kind !== "recipe")
    )
  )
}

const FileTree = TourDef.fragment((h, model: TourModel) => {
  const selected = getSelected(model, h.props.platform)?.name
  return VStack(h.div, { gap: "1" })
    .attr("style", "flex:1 1 240px;min-width:0")
    .children(
      Text(h.p, { size: "1", tone: "muted", mono: true }).attr("style", "margin:0 0 4px").children(tourFolder),
      ...getTree(h.props.platform).map((file) =>
        Button(h, {
          size: "1",
          fill: true,
          tone: Match.value(file.name === selected).pipe(
            Match.when(true, () => "neutral" as const),
            Match.orElse(() => "ghost" as const)
          ),
          pressed: file.name === selected,
          onPress: TourMessageSchema.PickedFile({ file: file.name }),
          children: [
            Text(h.span, { size: "1", mono: true, truncate: true }).children(file.name),
            Text(h.span, { size: "1", tone: "muted", mono: true })
              .attr("style", "margin-inline-start:auto")
              .children(file.kind)
          ]
        })
      )
    )
})

const RecipeCode = TourDef.fragment((h, model: TourModel) =>
  Option.match(Option.fromNullishOr(getSelected(model, h.props.platform)), {
    onNone: () => h.div,
    onSome: (file) =>
      h.div.attr("style", "flex:999 1 360px;min-width:0;max-height:640px;overflow:auto").children(
        CodeBlock(h, {
          key: `tour-code-${file.name}`,
          code: file.code,
          title: `${tourFolder}${file.name}`,
          lineNumbers: true
        })
      )
  })
)

const Files = TourDef.fragment((h, model: TourModel) =>
  HStack(h.div, { gap: "4", align: "start", wrap: true }).children(FileTree(h, model), RecipeCode(h, model))
)

export const view = TourDef.view((h, model) =>
  VStack(h.section, { gap: "3" })
    .attr("data-tour", "")
    .children(
      HStack(h.div, { justify: "between", align: "end", gap: "4", wrap: true }).children(
        VStack(h.div, { gap: "1" }).children(
          Text(h.h2, { size: "5", weight: "semibold" }).children(tourTitle),
          Text(h.p, { size: "2", tone: "muted" }).children(tourLead)
        ),
        Controls(h, model)
      ),
      Grid(h.div, { columns: "2", stack: true })
        .attr("style", `background:var(--gray-1);border:${border};border-radius:var(--radius-4,12px);overflow:hidden`)
        .children(
          Cell(h, Text(h.p, { size: "1", tone: "muted", mono: true, caps: true }).children("Recipes"), Files(h, model)),
          Cell(
            h,
            HStack(h.div, { justify: "between", align: "center" }).children(
              Text(h.p, { size: "1", tone: "muted", mono: true, caps: true }).children("Login template"),
              PlatformPicker(h, model)
            ),
            Stage(h, model)
          )
        )
    )
)
