import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples } from "../../platform/example/registry.constant.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformsSection } from "../../platform/platforms/platforms.view.ts"
import { platformEntries, recipeAliases } from "../../platform/platforms/platforms.constant.ts"
import { Center } from "@weft/components/layout/center"
import { Text } from "@weft/components/text"
import { Array, Match, Option } from "effect"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { getInstallationSection } from "./component-docs.pure.ts"

export const ComponentDocsPage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: { readonly vars: Vars; readonly platform: Platform; readonly onPlatform: (platform: Platform) => Msg }
) => {
  const pageExamples = examples.filter((e) => e.page === page.id)
  const platform = options.platform
  const entry = platformEntries[page.id]
  const renderer = Match.value(platform).pipe(
    Match.when("terminal", () => entry?.tui),
    Match.orElse(() => entry?.native)
  )
  return [
    PlatformsSection(h, {
      platform,
      vars: options.vars,
      name: page.title,
      recipe: entry?.recipe ?? recipeAliases[page.id] ?? page.id,
      entry,
      web: () =>
        Option.match(Array.head(pageExamples), {
          onNone: () => Text(h.p, { tone: "muted" }).children("See the examples below."),
          onSome: (first) => Center(h.div).children(first.component(h, { key: `platform-${first.id}` }))
        }),
      onSelect: options.onPlatform
    }),
    VStack(h.section, { gap: "4" }).children(
      Heading(h, "Examples"),
      ...pageExamples.map((e) => ExampleBlock(h, { id: e.id, ...look, platform, vars: options.vars }))
    ),
    VStack(h.section, { gap: "3" }).children(
      Heading(h, "Installation"),
      ...Blocks(
        h,
        `installation-${page.id}-${platform}`,
        getInstallationSection({
          page,
          platform,
          ...(renderer && {
            target: { component: renderer.component, module: renderer.module, specimen: entry?.showcase[0] ?? {} }
          })
        }).blocks,
        false
      )
    )
  ]
}
