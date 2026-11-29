import { CodeBlock } from "@weft/components/code-block"
import { Center } from "@weft/components/layout/center"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import { ExampleDef } from "./example.define.ts"
import { mapSourceToRecipe } from "./example.pure.map.ts"
import { examples } from "./registry.constant.ts"
import { Match } from "effect"
import { PlatformPreview } from "../platforms/platforms.view.ts"
import { mapSpecimensToSource } from "../platforms/platforms.pure.map.ts"
import type { Platform } from "../platforms/platforms.schema.ts"
import { platformEntries } from "../platforms/platforms.constant.ts"

const WebExample = (h: Parameters<Parameters<typeof ExampleDef.view>[0]>[0], example: (typeof examples)[number]) => [
  Section(h.div, { surface: "base", pad: "6", gap: "4" })
    .attr("data-example-preview", "")
    .children(Center(h.div).children(example.component(h, { key: example.id }))),
  Section(h.div, { pad: "3" }).children(
    CodeBlock(h, {
      code: mapSourceToRecipe({ source: example.source.trim() }),
      title: example.file,
      lineNumbers: true,
      collapsible: true,
      key: `code-${example.id}`
    })
  )
]

const getRendererNames = (side: "tui" | "native") =>
  Object.fromEntries(
    Object.entries(platformEntries).flatMap(([id, entry]) =>
      [entry[side] ?? []].flat().map(({ component, module }) => [id, { component, module }] as const)
    )
  )

const platformSuffix = (platform: Platform) =>
  Match.value(platform).pipe(
    Match.when("terminal", () => ".tui.ts"),
    Match.orElse(() => ".native.ts")
  )

export const view = ExampleDef.view((h) => {
  const example = examples.find((e) => e.id === h.props.id)!
  return Section(h.section, { surface: "card" }).children(
    Section(h.div, { pad: "3", divided: true }).children(
      Text(h.h3, { size: "2", weight: "medium" }).children(example.title)
    ),
    ...Match.value(h.props.platform ?? "web").pipe(
      Match.when("web", () => WebExample(h, example)),
      Match.orElse((platform) => {
        const entry = platformEntries[example.page]
        const renderer = Match.value(platform).pipe(
          Match.when("terminal", () => entry?.tui),
          Match.orElse(() => entry?.native)
        )
        return Match.value({ renderer, specimens: example.specimens }).pipe(
          Match.when({ renderer: Match.defined, specimens: Match.defined }, ({ renderer: found, specimens }) => [
            Section(h.div, { surface: "base", pad: "6", gap: "4" }).children(
              PlatformPreview(h, {
                platform,
                vars: h.props.vars ?? {},
                name: example.title,
                entry,
                specimens,
                page: example.page,
                key: example.id,
                web: () => example.component(h, { key: example.id })
              })
            ),
            Section(h.div, { pad: "3" }).children(
              CodeBlock(h, {
                code: mapSpecimensToSource({
                  component: found.component,
                  module: found.module,
                  name: example.id
                    .split("-")
                    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                    .join(""),
                  layout: entry?.layout ?? "row",
                  native: platform !== "terminal",
                  specimens,
                  renderers: getRendererNames(
                    Match.value(platform).pipe(
                      Match.when("terminal", () => "tui" as const),
                      Match.orElse(() => "native" as const)
                    )
                  )
                }),
                title: example.file.replace(".component.ts", platformSuffix(platform)),
                lineNumbers: true,
                key: `code-${example.id}-${platform}`
              })
            )
          ]),
          Match.orElse(() => WebExample(h, example))
        )
      })
    )
  )
})
