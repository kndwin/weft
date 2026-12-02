import { CodeBlock } from "@weft/components/code-block"
import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import { Match, Option } from "effect"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples, reactExamples, type ReactExample } from "../../platform/example/registry.constant.ts"
import { mapReactSourceToCode } from "../../platform/example/example.pure.map.ts"
import { ReactExamplePreview } from "../../platform/react-preview/react-preview.command.ts"
import { Center } from "@weft/components/layout/center"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import { platformEntries, reactScreenSources, screenSources } from "../../platform/platforms/platforms.constant.ts"
import { mapScreenSourceToCode } from "../../platform/platforms/platforms.pure.map.ts"
import type { Platform, Renderer } from "../../platform/platforms/platforms.schema.ts"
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

const getReactScreenSource = (id: string, platform: Platform) =>
  Match.value(platform).pipe(
    Match.when("web", () => undefined),
    Match.when("terminal", () => reactScreenSources[`./screens/${id}-react-tui.component.tsx`]),
    Match.orElse(() => reactScreenSources[`./screens/${id}-react-native.component.tsx`])
  )

const ReactExampleBlock = <Msg>(h: Html.H<Msg>, example: ReactExample) =>
  Section(h.section, { surface: "card" }).children(
    Section(h.div, { pad: "3", divided: true }).children(
      Text(h.h3, { size: "2", weight: "medium" }).children(example.title)
    ),
    Section(h.div, { surface: "base", pad: "6", gap: "4" })
      .attr("data-example-preview", "")
      .children(Center(h.div).children(h.div.onMount(ReactExamplePreview({ id: example.id })))),
    Section(h.div, { pad: "3" }).children(
      CodeBlock(h, {
        code: mapReactSourceToCode({ source: example.source }),
        title: `src/${example.page}-${example.file.split("/").at(-1)?.replace("-react.component", "") ?? ""}`,
        lineNumbers: true,
        collapsible: true,
        key: `code-${example.id}`
      })
    )
  )

export const hasReactTemplate = (id: string) => reactExamples.some((e) => e.page === id)

export const TemplatePage = <Msg>(
  h: Html.H<Msg>,
  page: Page,
  look: Look,
  options: {
    readonly vars: Vars
    readonly platform: Platform
    readonly renderer: Renderer
  }
) => [
  PlatformsSection(h, {
    platform: options.platform,
    vars: options.vars,
    name: page.title,
    entry: platformEntries[page.id],
    web: () =>
      VStack(h.div, { gap: "6" }).children(
        ...Match.value({ renderer: options.renderer, react: hasReactTemplate(page.id) }).pipe(
          Match.when({ renderer: "react", react: true }, () =>
            reactExamples.filter((e) => e.page === page.id).map((e) => ReactExampleBlock(h, e))
          ),
          Match.orElse(() =>
            examples.filter((e) => e.page === page.id).map((e) => ExampleBlock(h, { id: e.id, ...look }))
          )
        )
      )
  }),
  ...Match.value(options.renderer).pipe(
    Match.when("react", () =>
      Option.match(Option.fromNullishOr(getReactScreenSource(page.id, options.platform)), {
        onNone: () => [],
        onSome: (source) => [
          CodeBlock(h, {
            key: `react-screen-${page.id}-${options.platform}`,
            code: mapReactSourceToCode({ source }),
            title: `src/${page.id}.tsx`,
            lineNumbers: true,
            collapsible: true
          })
        ]
      })
    ),
    Match.orElse(() =>
      Option.match(Option.fromNullishOr(getScreenSource(page.id, options.platform)), {
        onNone: () => [],
        onSome: (code) => [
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
        ]
      })
    )
  )
]
