import { VStack } from "@weft/components/layout/stack"
import { Center } from "@weft/components/layout/center"
import { Section } from "@weft/components/layout/section"
import type { Html } from "@effect/ui/html"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples, reactExamples } from "../../platform/example/registry.constant.ts"
import { mapReactSourceToCode } from "../../platform/example/example.pure.map.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"
import type { Platform, Renderer } from "../../platform/platforms/platforms.schema.ts"
import { ReactPreview } from "../../platform/react-preview/react-preview.command.ts"
import { PlatformsSection, RecipeCode } from "../../platform/platforms/platforms.view.ts"
import { platformEntries, recipeAliases, recipeSources } from "../../platform/platforms/platforms.constant.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import { Text } from "@weft/components/text"
import { Array, Match, Option } from "effect"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { getInstallationSection, getLoomEmbed, getLoomSection, getReactSections } from "./component-docs.pure.ts"
import { Embed } from "@weft/loom/embed"
import type { ContentSection } from "../../platform/content/block.schema.ts"
import type { Child } from "@effect/ui/View"

const LoomCanvasEmbed = <Msg>(h: Html.H<Msg>, page: Page, renderer: Renderer) =>
  Option.match(getLoomEmbed({ page, renderer }), {
    onNone: () => [],
    onSome: (embed) => [
      Embed(h, { key: `loom-embed-${page.id}-${renderer}`, props: { ...embed, renderer } }) as Child<Msg>
    ]
  })

const DocsSection = <Msg>(h: Html.H<Msg>, page: Page, renderer: Renderer, key: string, section: ContentSection) =>
  VStack(h.section, { gap: "3" }).children(
    Heading(h, section.heading),
    ...Match.value(section.heading).pipe(
      Match.when("Loom", () => LoomCanvasEmbed(h, page, renderer)),
      Match.orElse(() => [])
    ),
    ...Blocks(h, key, section.blocks, false)
  )

export const ComponentDocsPage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: {
    readonly vars: Vars
    readonly platform: Platform
    readonly renderer: Renderer
  }
) => {
  const pageExamples = examples.filter((e) => e.page === page.id)
  const platform = options.platform
  const entry = platformEntries[page.id]
  const renderer = Match.value(platform).pipe(
    Match.when("terminal", () => entry?.tui),
    Match.orElse(() => entry?.native)
  )
  const recipe = entry?.recipe ?? recipeAliases[page.id] ?? page.id
  const listed = Match.value(platform).pipe(
    Match.when("web", () => pageExamples.slice(1)),
    Match.orElse(() => pageExamples)
  )
  const effectUiPreview = () =>
    Option.match(Array.head(pageExamples), {
      onNone: () => Text(h.p, { tone: "muted" }).children("See the examples below."),
      onSome: (example) => ExampleBlock(h, { id: example.id, ...look, platform, vars: options.vars })
    })
  const reactPreview = () =>
    Option.match(Option.fromNullishOr(page.reactLoom), {
      onNone: () => Text(h.p, { tone: "muted" }).children("No React version yet."),
      onSome: (loom) =>
        Section(h.section, { surface: "card" }).children(
          Section(h.div, { surface: "base", pad: "6" }).children(
            Center(h.div).children(h.div.onMount(ReactPreview({ file: loom.file })))
          )
        )
    })
  const effectUiSections = [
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
      ),
      ...RecipeCode(h, { platform, recipe })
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
        getLoomSection({ page }).map((section) => DocsSection(h, page, "effect-ui", `loom-${page.id}`, section))
      ),
      Match.orElse(() => [])
    )
  ]
  return [
    PlatformsSection(h, {
      platform,
      vars: options.vars,
      name: page.title,
      entry,
      web: () => Match.value(options.renderer).pipe(Match.when("react", reactPreview), Match.orElse(effectUiPreview))
    }),
    ...Match.value(options.renderer).pipe(
      Match.when("react", () =>
        getReactSections({
          page,
          platform,
          specimen: entry?.showcase[0] ?? {},
          recipes: getRecipeFiles({ recipe, platform, sources: recipeSources }),
          ...Option.match(
            Option.fromNullishOr(
              reactExamples.find((e) => e.page === page.id && e.file.endsWith("/usage-react.component.tsx"))
            ),
            {
              onNone: () => ({}),
              onSome: (example) => ({ usage: mapReactSourceToCode({ source: example.source }) })
            }
          )
        }).map((section) => DocsSection(h, page, "react", `react-${page.id}-${platform}-${section.heading}`, section))
      ),
      Match.orElse(() => effectUiSections)
    )
  ]
}
