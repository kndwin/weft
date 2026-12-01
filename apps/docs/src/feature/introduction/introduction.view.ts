import { ButtonLink } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Logo } from "../../platform/ui/ui.view.ts"
import { heroCode, heroReactCode, heroReactTagline, heroTagline, heroTitle } from "./introduction.constant.ts"
import type { Renderer } from "../../platform/platforms/platforms.schema.ts"
import { Match } from "effect"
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

export const IntroductionPage = <Msg>(h: Html.H<Msg>, links: IntroductionLinks, renderer: Renderer) => [
  Hero(h, links, renderer),
  VStack(h.section, { gap: "3" }).children(
    CodeBlock(h, {
      code: Match.value(renderer).pipe(
        Match.when("react", () => heroReactCode),
        Match.orElse(() => heroCode)
      ),
      language: "ts",
      key: `introduction-recipe-${renderer}`
    })
  )
]
