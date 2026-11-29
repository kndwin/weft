import { CodeBlock } from "@weft/components/code-block"
import { DeviceFrame } from "@weft/components/device-frame"
import { Center } from "@weft/components/layout/center"
import { VStack } from "@weft/components/layout/stack"
import { Tabs } from "@weft/components/tabs"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import type { Child, Input } from "@effect/ui/View"
import { Array, Match, Option, Schema } from "effect"
import { LivePreview } from "../live-preview/live-preview.component.ts"
import type { Vars } from "../theme/theme.schema.ts"
import { Heading } from "../ui/ui.view.ts"
import { platformEntries, platformTabs, recipeSources } from "./platforms.constant.ts"
import { getRecipeFiles } from "./platforms.pure.ts"
import { type Platform, type PlatformEntry, PlatformSchema, type Specimen } from "./platforms.schema.ts"

const Placeholder = <Msg>(h: Html.H<Msg>, text: string) =>
  Center(h.div)
    .attr("style", "min-height:8em;padding:1em;text-align:center")
    .children(Text(h.p, { tone: "muted", size: "2" }).children(text))

const pageOf = (entry: PlatformEntry | undefined) =>
  Object.entries(platformEntries).find(([, found]) => found === entry)?.[0] ?? ""

const Live = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly page: string
    readonly key: string
    readonly layout: PlatformEntry["layout"]
    readonly specimens: ReadonlyArray<Specimen>
  }
) =>
  LivePreview(h, {
    key: `live-${options.key}-${options.platform}`,
    props: {
      page: options.page,
      platform: options.platform,
      vars: options.vars,
      layout: options.layout,
      specimens: options.specimens
    }
  }) as Child<Msg>

export const PlatformPreview = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly name: string
    readonly entry: PlatformEntry | undefined
    readonly specimens: ReadonlyArray<Specimen>
    readonly web: () => Input<Msg, never>
    readonly page?: string | undefined
    readonly key?: string | undefined
  }
) => {
  const page = options.page ?? pageOf(options.entry)
  const key = options.key ?? page
  return Match.value(options.platform).pipe(
    Match.when("web", () => DeviceFrame(h, { device: "browser", label: "Web", children: [options.web()] })),
    Match.when("terminal", () =>
      DeviceFrame(h, {
        device: "terminal",
        label: "Terminal",
        children: [
          Match.value(options.entry?.tui).pipe(
            Match.when(undefined, () =>
              Placeholder(
                h,
                `${options.name} has no terminal version yet: it needs a terminal recipe override and component.`
              )
            ),
            Match.orElse(() =>
              Live(h, {
                platform: options.platform,
                vars: options.vars,
                page,
                key,
                layout: options.entry?.layout ?? "row",
                specimens: options.specimens
              })
            )
          )
        ]
      })
    ),
    Match.orElse((device) =>
      Center(h.div).children(
        DeviceFrame(h, {
          device,
          label: Match.value(device).pipe(
            Match.when("ios", () => "iOS (mocked)"),
            Match.orElse(() => "Android (mocked)")
          ),
          children: Match.value(options.entry?.native).pipe(
            Match.when(undefined, () => [
              Placeholder(
                h,
                `${options.name} has no native version yet: it needs a native recipe override and component.`
              )
            ]),
            Match.orElse(() => [
              Live(h, {
                platform: options.platform,
                vars: options.vars,
                page,
                key,
                layout: options.entry?.nativeLayout ?? "column",
                specimens: options.specimens
              })
            ])
          )
        })
      )
    )
  )
}

export const PlatformsSection = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly platform: Platform
    readonly vars: Vars
    readonly name: string
    readonly recipe: string
    readonly entry: PlatformEntry | undefined
    readonly web: () => Input<Msg, never>
    readonly onSelect: (platform: Platform) => Msg
  }
) =>
  VStack(h.section, { gap: "4" }).children(
    Heading(h, "Platforms"),
    Text(h.p, { tone: "muted" }).children(
      "One recipe, an override per engine, drawn in your theme. Pick a platform and the examples below follow it. The terminal and phones run the real terminal and native components, drawn in the browser."
    ),
    Tabs(h, {
      key: "platform-tabs",
      label: "Platform",
      value: options.platform,
      onSelect: ({ value }) =>
        Option.getOrUndefined(Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), options.onSelect)),
      tabs: platformTabs.map(({ value, label }) => {
        const files = getRecipeFiles({ recipe: options.recipe, platform: value, sources: recipeSources })
        return {
          value,
          label,
          content: [
            VStack(h.div, { gap: "4" }).children(
              PlatformPreview(h, {
                platform: value,
                vars: options.vars,
                name: options.name,
                entry: options.entry,
                specimens: options.entry?.showcase ?? [],
                web: options.web
              }),
              ...Option.match(Array.head(files), {
                onNone: () => [],
                onSome: (first) => [
                  CodeBlock(h, {
                    key: `recipe-${value}`,
                    code: first.code,
                    files,
                    lineNumbers: true,
                    collapsible: true
                  })
                ]
              })
            )
          ]
        }
      })
    })
  )
