import { CodeBlock } from "@weft/components/code-block"
import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples } from "../../platform/example/registry.constant.ts"
import { platformEntries, screenSources } from "../../platform/platforms/platforms.constant.ts"
import { mapScreenSourceToCode } from "../../platform/platforms/platforms.pure.map.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformsSection } from "../../platform/platforms/platforms.view.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"

const findScreenSource = (prefix: string) =>
  Object.entries(screenSources).find(([path]) => path.startsWith(prefix))?.[1]

const getScreenSource = (id: string, platform: Platform) =>
  Match.value(platform).pipe(
    Match.when("web", () => undefined),
    Match.when("terminal", () => findScreenSource(`./screens/${id}-tui.`)),
    Match.orElse(() => findScreenSource(`./screens/${id}-native.`))
  )

export const TemplatePage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: { readonly vars: Vars; readonly platform: Platform; readonly onPlatform: (platform: Platform) => Msg }
) => [
  PlatformsSection(h, {
    platform: options.platform,
    vars: options.vars,
    name: page.title,
    entry: platformEntries[page.id],
    web: () =>
      VStack(h.div, { gap: "6" }).children(
        ...examples.filter((e) => e.page === page.id).map((e) => ExampleBlock(h, { id: e.id, ...look }))
      ),
    onSelect: options.onPlatform
  }),
  ...Match.value(getScreenSource(page.id, options.platform)).pipe(
    Match.when(undefined, () => []),
    Match.orElse((code) => [
      CodeBlock(h, {
        key: `screen-${page.id}-${options.platform}`,
        code: mapScreenSourceToCode({ source: code }),
        title: `screens/${page.id}.${Match.value(options.platform).pipe(
          Match.when("terminal", () => "tui"),
          Match.orElse(() => "native")
        )}.ts`,
        lineNumbers: true,
        collapsible: true
      })
    ])
  )
]
