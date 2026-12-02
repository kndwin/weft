import { Button } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { Grid } from "@weft/components/layout/grid"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Input } from "@effect/ui/View"
import { Array, Match, Option } from "effect"
import { examples, reactExamples } from "../../platform/example/registry.constant.ts"
import { platformEntries, recipeSources } from "../../platform/platforms/platforms.constant.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformPreview } from "../../platform/platforms/platforms.view.ts"
import { ReactExamplePreview } from "../../platform/react-preview/react-preview.command.ts"
import { getTheme, getThemeVars } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { mapVarsToInlineStyle } from "../theme-builder/customize.pure.map.ts"
import { tourLead, tourRecipes, tourTemplate, tourTitle } from "./tour.constant.ts"
import { TourDef } from "./tour.define.ts"
import { type TourModel, TourMessageSchema } from "./tour.schema.ts"

const entry = platformEntries[tourTemplate]
const border = "1px solid var(--gray-6)"

const getVars = (model: TourModel) => getThemeVars({ theme: getTheme({ name: model.theme }), mode: model.mode })

const getFiles = (recipe: string) => [
  ...getRecipeFiles({ recipe, platform: undefined, sources: recipeSources }),
  ...(["web", "terminal", "ios"] as const).flatMap((platform) =>
    getRecipeFiles({ recipe, platform, sources: recipeSources }).filter(
      (file) => file.name !== `${recipe}.component.recipe.ts`
    )
  )
]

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

const Label = TourDef.fragment((h, text: string) =>
  Text(h.p, { size: "1", tone: "muted", mono: true, caps: true }).attr("style", "margin:0 0 12px").children(text)
)

const Cell = TourDef.fragment((h, label: string, content: Input<typeof TourMessageSchema.Type, never>) =>
  h.div
    .attr("style", "padding:16px;min-width:0;display:flex;flex-direction:column;box-shadow:0 0 0 1px var(--gray-6)")
    .children(Label(h, label), content)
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

const Stage = TourDef.fragment((h, model: TourModel, platform: Platform, zoom: string) =>
  h.div
    .attr("data-tour-stage", platform)
    .attr(
      "style",
      `${mapVarsToInlineStyle({ vars: getVars(model) })};flex:1;display:grid;place-items:center;background:var(--gray-2);border-radius:var(--radius-3,8px);padding:16px;min-width:0;overflow:hidden`
    )
    .children(
      h.div.attr("style", `zoom:${zoom};max-width:100%`).children(
        PlatformPreview(h, {
          platform,
          vars: getVars(model),
          name: "Login",
          entry,
          specimens: entry?.showcase ?? [],
          page: tourTemplate,
          key: `tour-${platform}`,
          web: () => Web(h)
        })
      )
    )
)

const RecipeCode = TourDef.fragment((h, model: TourModel) => {
  const files = getFiles(model.recipe)
  return VStack(h.div, { gap: "3" }).children(
    HStack(h.div, { gap: "1", wrap: true }).children(
      ...tourRecipes.map(({ value, label }) =>
        Pick(h, value === model.recipe, label, TourMessageSchema.PickedRecipe({ recipe: value }))
      )
    ),
    Option.match(Array.head(files), {
      onNone: () => h.div,
      onSome: (first) =>
        h.div.attr("style", "max-height:760px;overflow:auto").children(
          CodeBlock(h, {
            key: `tour-code-${model.recipe}`,
            code: first.code,
            files,
            lineNumbers: true
          })
        )
    })
  )
})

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
          Cell(h, "Recipe", RecipeCode(h, model)),
          h.div.children(
            Grid(h.div, { columns: "2", stack: true }).children(
              Cell(h, "Web", Stage(h, model, "web", "0.85")),
              Cell(h, "iOS", Stage(h, model, "ios", "0.6"))
            ),
            Cell(h, "Terminal", Stage(h, model, "terminal", "0.8"))
          )
        )
    )
)
