import { ButtonLink } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "effect/ui/html"
import { Logo } from "../../platform/ui/ui.view.ts"
import {
  brandsLead,
  brandsTitle,
  heroReactTagline,
  heroTagline,
  heroTitle,
  planText,
  planTitle,
  planUrl
} from "./introduction.constant.ts"
import { Button } from "@weft/components/button"
import { themes } from "../../platform/theme/themes.constant.ts"
import { ThemeMark } from "../../platform/ui/brand.view.ts"
import { ThemeSheet } from "../../platform/ui/theme-sheet.view.ts"
import { Tour } from "./tour.component.ts"
import type { Platform, Renderer } from "../../platform/platforms/platforms.schema.ts"
import type { Child } from "effect/ui/View"
import { Match } from "effect"
import type { Vars } from "../../platform/theme/theme.schema.ts"
import type { IntroductionLinks } from "./introduction.schema.ts"

const Hero = <Msg>(h: Html.H<Msg>, links: IntroductionLinks, renderer: Renderer) =>
  VStack(h.header, { gap: "4", align: "center" })
    .attr("style", "padding:48px 0 8px;text-align:center")
    .children(
      Logo(h, 72),
      Text(h.h1, { size: "6", weight: "semibold" }).attr("style", "font-size:3rem;line-height:1").children(heroTitle),
      Text(h.p, { size: "5", weight: "medium" }).children(
        Match.value(renderer).pipe(
          Match.when("react", () => heroReactTagline),
          Match.orElse(() => heroTagline)
        )
      ),
      HStack(h.div, { gap: "2", justify: "center", wrap: true }).children(
        ButtonLink(h.a.attr("href", links.start), { tone: "primary" }).children("Get started"),
        ButtonLink(h.a.attr("href", links.example), { tone: "neutral" }).children("See the templates")
      )
    )

const Brands = <Msg>(h: Html.H<Msg>, theme: string, vars: Vars, onTheme: (theme: string) => Msg) =>
  VStack(h.section, { gap: "6" })
    .attr("style", "padding-top:48px")
    .children(
      VStack(h.div, { gap: "2", align: "center" })
        .attr("style", "text-align:center")
        .children(
          Text(h.h2, { size: "6", weight: "semibold", display: true }).children(brandsTitle),
          Text(h.p, { size: "3", tone: "muted" }).attr("style", "max-width:620px").children(brandsLead)
        ),
      HStack(h.div, { gap: "2", justify: "center", wrap: true }).children(
        ...themes.map((option) =>
          Button(h, {
            size: "1",
            tone: Match.value(option.name === theme).pipe(
              Match.when(true, () => "primary" as const),
              Match.orElse(() => "neutral" as const)
            ),
            onPress: onTheme(option.name),
            children: [ThemeMark(h, option.name, 14), option.name]
          })
        )
      ),
      ThemeSheet(h, theme, vars)
    )

const Plan = <Msg>(h: Html.H<Msg>) =>
  VStack(h.section, { gap: "2", align: "center" })
    .attr("style", "padding-top:48px;text-align:center")
    .children(
      Text(h.h2, { size: "5", weight: "semibold" }).children(planTitle),
      Text(h.p, { size: "3", tone: "muted" }).attr("style", "max-width:620px").children(planText),
      ButtonLink(h.a.attr("href", planUrl), { tone: "neutral" }).children("See Plan")
    )

export const IntroductionPage = <Msg>(
  h: Html.H<Msg>,
  links: IntroductionLinks,
  options: {
    readonly renderer: Renderer
    readonly platform: Platform
    readonly onPlatform: (platform: Platform) => Msg
    readonly vars: Vars
    readonly theme: string
    readonly onTheme: (theme: string) => Msg
  }
) => [
  Hero(h, links, options.renderer),
  Tour(h, {
    key: "tour",
    props: { renderer: options.renderer, platform: options.platform, vars: options.vars, theme: options.theme },
    onEmit: { PickedPlatform: ({ platform }) => options.onPlatform(platform) }
  }) as Child<Msg>,
  Brands(h, options.theme, options.vars, options.onTheme),
  Plan(h)
]
