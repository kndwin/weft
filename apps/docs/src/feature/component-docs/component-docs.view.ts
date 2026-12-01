import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples } from "../../platform/example/registry.constant.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformsSection, RecipeSection } from "../../platform/platforms/platforms.view.ts"
import { platformEntries, recipeAliases } from "../../platform/platforms/platforms.constant.ts"
import { Text } from "@weft/components/text"
import { Array, Match, Option } from "effect"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { getInstallationSection, getLoomSection, getReactSection } from "./component-docs.pure.ts"

export const ComponentDocsPage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: {
    readonly vars: Vars
    readonly platform: Platform
    readonly onPlatform: (platform: Platform) => Msg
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
    VStack(h.section, { gap: "3" }).children(
      Heading(h, "Installation"),
      ...Blocks(
        h,
        `installation-${page.id}-${platform}`,
        getInstallationSection({
          page,
          platform,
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
          ...listed.map((e) => ExampleBlock(h, { id: e.id, ...look, platform, vars: options.vars }))
        )
      ])
    ),
    ...Match.value(platform).pipe(
      Match.when("web", () =>
        getLoomSection({ page }).map((section) =>
          VStack(h.section, { gap: "3" }).children(
            Heading(h, section.heading),
            ...Blocks(h, `loom-${page.id}`, section.blocks, false)
          )
        )
      ),
      Match.orElse(() => [])
    ),
    ...getReactSection({ page, platform, specimen: entry?.showcase[0] ?? {} }).map((section) =>
      VStack(h.section, { gap: "3" }).children(
        Heading(h, section.heading),
        ...Blocks(h, `react-${page.id}-${platform}`, section.blocks, false)
      )
    ),
    ...RecipeSection(h, { platform, recipe: entry?.recipe ?? recipeAliases[page.id] ?? page.id })
  ]
}
