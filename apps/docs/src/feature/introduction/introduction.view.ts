import { ButtonLink } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "effect/ui/html"
import { Logo } from "../../platform/ui/ui.view.ts"
import {
  brandTemplates,
  brandsLead,
  brandsTitle,
  heroReactTagline,
  heroTagline,
  heroTitle
} from "./introduction.constant.ts"
import { Button } from "@weft/components/button"
import { Grid } from "@weft/components/layout/grid"
import { Center } from "@weft/components/layout/center"
import { Section } from "@weft/components/layout/section"
import { examples } from "../../platform/example/registry.constant.ts"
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

const TemplateCard = <Msg>(h: Html.H<Msg>, template: (typeof brandTemplates)[number], href: string) =>
  Section(h.div, { surface: "card" })
    .attr("style", "border-radius:var(--radius-container)")
    .children(
      Section(h.div, { pad: "3", divided: true }).children(
        HStack(h.div, { justify: "between", gap: "2" }).children(
          Text(h.h3, { size: "2", weight: "medium" }).children(template.title),
          Text(h.a, { size: "1", tone: "accent" }).attr("href", href).children("Open template")
        )
      ),
      Section(h.div, { surface: "base", pad: "6", grow: true })
        .attr(
          "style",
          "max-height:620px;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,#000 85%,transparent);mask-image:linear-gradient(to bottom,#000 85%,transparent)"
        )
        .children(
          Center(h.div).children(
            ...examples
              .filter((example) => example.id === template.id)
              .map((example) => example.component(h, { key: `brand-${example.id}` }))
          )
        )
    )

const Brands = <Msg>(
  h: Html.H<Msg>,
  theme: string,
  vars: Vars,
  onTheme: (theme: string) => Msg,
  getHref: (page: string) => string
) =>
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
      ThemeSheet(h, theme, vars),
      Grid(h.div, { columns: "2", gap: "4" }).children(
        ...brandTemplates
          .filter((template) => !template.wide)
          .map((template) => TemplateCard(h, template, getHref(template.page)))
      ),
      ...brandTemplates
        .filter((template) => template.wide)
        .map((template) => TemplateCard(h, template, getHref(template.page)))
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
    readonly getHref: (page: string) => string
  }
) => [
  Hero(h, links, options.renderer),
  Tour(h, {
    key: "tour",
    props: { renderer: options.renderer, platform: options.platform, vars: options.vars },
    onEmit: { PickedPlatform: ({ platform }) => options.onPlatform(platform) }
  }) as Child<Msg>,
  Brands(h, options.theme, options.vars, options.onTheme, options.getHref)
]
