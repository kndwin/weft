import { ButtonLink } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { Grid } from "@weft/components/layout/grid"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import { Heading, Logo } from "../../platform/ui/ui.view.ts"
import {
  heroCards,
  heroCode,
  heroCodeTitle,
  heroTagline,
  heroText,
  heroTitle,
  introductionSections
} from "./introduction.constant.ts"
import type { IntroductionLinks } from "./introduction.schema.ts"

const Hero = <Msg>(h: Html.H<Msg>, links: IntroductionLinks) =>
  VStack(h.header, { gap: "4", align: "center" })
    .attr("style", "text-align:center;padding-block:clamp(1rem,6vh,4rem) 1rem")
    .children(
      Logo(h, 72),
      Text(h.h1, { size: "6", weight: "semibold" })
        .attr("style", "font-size:clamp(2.5rem,7vw,3.5rem);letter-spacing:-0.03em;line-height:1.1")
        .children(heroTitle),
      Text(h.p, { size: "4", weight: "medium" }).children(heroTagline),
      Text(h.p, { size: "3", tone: "muted" }).attr("style", "max-width:36rem").children(heroText),
      HStack(h.div, { gap: "2", justify: "center", wrap: true })
        .attr("style", "padding-top:0.5rem")
        .children(
          ButtonLink(h.a.attr("href", links.start), { tone: "primary" }).children("Get started"),
          ButtonLink(h.a.attr("href", links.example), { tone: "neutral" }).children("See the templates")
        )
    )

const Card = <Msg>(h: Html.H<Msg>, label: string, title: string, text: string) =>
  Section(h.article, { surface: "card", pad: "4", gap: "2" }).children(
    Text(h.div, { size: "1", mono: true }).children(label),
    Text(h.h3, { size: "4", weight: "semibold" }).children(title),
    Text(h.p, { size: "2", tone: "muted" }).children(text)
  )

export const IntroductionPage = <Msg>(h: Html.H<Msg>, links: IntroductionLinks) => [
  Hero(h, links),
  VStack(h.section, { gap: "3" }).children(
    Heading(h, "Three things you own"),
    Grid(h.div, { columns: "3", gap: "3", stack: true }).children(
      ...heroCards.map((card) => Card(h, card.label, card.title, card.text))
    ),
    CodeBlock(h, { code: heroCode, title: heroCodeTitle, language: "ts", key: "introduction-recipe" })
  ),
  ...introductionSections.map((section) =>
    VStack(h.section, { gap: "3" }).children(
      Heading(h, section.heading),
      Grid(h.div, { columns: "2", gap: "3", stack: true }).children(
        ...section.blocks.flatMap((block) =>
          Match.value(block).pipe(
            Match.tag("Entries", ({ entries }) =>
              entries.map((entry) =>
                Section(h.article, { surface: "card", pad: "4", gap: "1" }).children(
                  Text(h.h3, { size: "4", weight: "semibold" }).children(entry.title),
                  Text(h.p, { size: "2", tone: "muted" }).children(entry.text)
                )
              )
            ),
            Match.orElse(() => [])
          )
        )
      )
    )
  )
]
