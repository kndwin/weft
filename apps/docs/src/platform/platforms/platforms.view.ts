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
import { platformEntries, platformTabs, recipeSources, targetTabs } from "./platforms.constant.ts"
import { getRecipeFiles } from "./platforms.pure.ts"
import { type Platform, type PlatformEntry, PlatformSchema, type Specimen, type Target } from "./platforms.schema.ts"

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
    Match.when("web", () => options.web()),
    Match.when("terminal", () =>
      DeviceFrame(h, {
        device: "terminal",
        label: "Terminal",
        children: [
          Match.value(options.entry?.tui).pipe(
            Match.when(undefined, () => Placeholder(h, "Not in the terminal yet.")),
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
            Match.when(undefined, () => [Placeholder(h, "Not on iOS and Android yet.")]),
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
    readonly entry: PlatformEntry | undefined
    readonly web: () => Input<Msg, never>
    readonly onSelect: (platform: Platform) => Msg
  }
) =>
  Tabs(h, {
    key: "platform-tabs",
    label: "Platform",
    value: options.platform,
    onSelect: ({ value }) =>
      Option.getOrUndefined(Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), options.onSelect)),
    tabs: platformTabs.map(({ value, label }) => ({
      value,
      label,
      content: [
        PlatformPreview(h, {
          platform: value,
          vars: options.vars,
          name: options.name,
          entry: options.entry,
          specimens: options.entry?.showcase ?? [],
          web: options.web
        })
      ]
    }))
  })

export const TargetsSection = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly target: Target
    readonly vars: Vars
    readonly name: string
    readonly entry: PlatformEntry | undefined
    readonly web: () => Input<Msg, never>
    readonly react: () => Input<Msg, never>
    readonly onSelect: (target: Target) => Msg
  }
) =>
  h.div.attr("data-target-tabs", "").children(
    Tabs(h, {
      key: "target-tabs",
      label: "Platform and renderer",
      value:
        targetTabs.find((tab) => tab.platform === options.target.platform && tab.renderer === options.target.renderer)
          ?.value ?? "web",
      onSelect: ({ value }) =>
        Option.getOrUndefined(
          Option.map(
            Array.findFirst(targetTabs, (tab) => tab.value === value),
            (tab) => options.onSelect({ platform: tab.platform, renderer: tab.renderer })
          )
        ),
      tabs: targetTabs.map(({ value, label, platform, renderer }) => ({
        value,
        label,
        content: [
          PlatformPreview(h, {
            platform,
            vars: options.vars,
            name: options.name,
            entry: options.entry,
            specimens: options.entry?.showcase ?? [],
            key: `${pageOf(options.entry)}-${value}`,
            web: Match.value(renderer).pipe(
              Match.when("react", () => options.react),
              Match.orElse(() => options.web)
            )
          })
        ]
      }))
    })
  )

export const RecipeSection = <Msg>(
  h: Html.H<Msg>,
  options: { readonly platform: Platform; readonly recipe: string }
) => {
  const files = getRecipeFiles({ recipe: options.recipe, platform: options.platform, sources: recipeSources })
  return Option.match(Array.head(files), {
    onNone: () => [],
    onSome: (first) => [
      VStack(h.section, { gap: "3" }).children(
        Heading(h, "Recipe"),
        Text(h.p, { tone: "muted" }).children(
          "The portable recipe and this platform's override. weft add copies both."
        ),
        CodeBlock(h, {
          key: `recipe-${options.platform}`,
          code: first.code,
          files,
          lineNumbers: true,
          collapsible: true
        })
      )
    ]
  })
}
