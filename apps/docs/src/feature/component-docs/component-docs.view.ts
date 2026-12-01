import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples } from "../../platform/example/registry.constant.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"
import { type Platform, type Renderer, RendererSchema } from "../../platform/platforms/platforms.schema.ts"
import { ToggleGroup } from "@weft/components/toggle-group"
import { HStack } from "@weft/components/layout/stack"
import { PlatformsSection, RecipeSection } from "../../platform/platforms/platforms.view.ts"
import { platformEntries, recipeAliases } from "../../platform/platforms/platforms.constant.ts"
import { Text } from "@weft/components/text"
import { Array, Match, Option, Schema } from "effect"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { getInstallationSection, getLoomSection } from "./component-docs.pure.ts"

export const ComponentDocsPage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: {
    readonly vars: Vars
    readonly platform: Platform
    readonly onPlatform: (platform: Platform) => Msg
    readonly renderer: Renderer
    readonly onRenderer: (renderer: Renderer) => Msg
  }
) => {
  const pageExamples = examples.filter((e) => e.page === page.id)
  const platform = options.platform
  const entry = platformEntries[page.id]
  const renderer = Match.value(platform).pipe(
    Match.when("terminal", () => entry?.tui),
    Match.orElse(() => entry?.native)
  )
  const listed = Match.value(platform).pipe(
    Match.when("web", () => pageExamples.slice(1)),
    Match.orElse(() => pageExamples)
  )
  return [
    PlatformsSection(h, {
      platform,
      vars: options.vars,
      name: page.title,
      entry,
      web: () =>
        Option.match(Array.head(pageExamples), {
          onNone: () => Text(h.p, { tone: "muted" }).children("See the examples below."),
          onSome: (example) => ExampleBlock(h, { id: example.id, ...look, platform, vars: options.vars })
        }),
      onSelect: options.onPlatform
    }),
    HStack(h.div, { gap: "3", align: "center" }).children(
      Text(h.span, { tone: "muted", size: "1" }).children("Renderer"),
      ToggleGroup(h, {
        key: "renderer",
        label: "Renderer",
        size: "1",
        items: [
          { value: "effect-ui", label: "Effect UI" },
          { value: "react", label: "React" }
        ],
        value: [options.renderer],
        onToggle: ({ value }) =>
          Option.getOrUndefined(
            Option.map(
              Option.flatMap(Array.head(value), Schema.decodeUnknownOption(RendererSchema)),
              options.onRenderer
            )
          )
      })
    ),
    VStack(h.section, { gap: "3" }).children(
      Heading(h, "Installation"),
      ...Blocks(
        h,
        `installation-${page.id}-${platform}-${options.renderer}`,
        getInstallationSection({
          page,
          platform,
          renderer: options.renderer,
          recipes: false,
          ...(renderer && {
            target: { component: renderer.component, module: renderer.module, specimen: entry?.showcase[0] ?? {} }
          })
        }).blocks,
        false
      )
    ),
    ...Match.value(listed.length).pipe(
      Match.when(0, () => []),
      Match.orElse(() => [
        VStack(h.section, { gap: "4" }).children(
          Heading(h, "Examples"),
          ...Match.value(options.renderer).pipe(
            Match.when("react", () => [
              Text(h.p, { tone: "muted" }).children(
                "The examples are written with Effect UI. The React version takes the same options and looks the same; its loom below shows it in use."
              )
            ]),
            Match.orElse(() => [])
          ),
          ...listed.map((e) => ExampleBlock(h, { id: e.id, ...look, platform, vars: options.vars }))
        )
      ])
    ),
    ...Match.value(platform).pipe(
      Match.when("web", () =>
        getLoomSection({ page, renderer: options.renderer }).map((section) =>
          VStack(h.section, { gap: "3" }).children(
            Heading(h, section.heading),
            ...Blocks(h, `loom-${page.id}-${options.renderer}`, section.blocks, false)
          )
        )
      ),
      Match.orElse(() => [])
    ),
    ...RecipeSection(h, { platform, recipe: entry?.recipe ?? recipeAliases[page.id] ?? page.id })
  ]
}
