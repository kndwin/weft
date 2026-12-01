import { Section } from "@weft/components/layout/section"
import { HStack, StackItem, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { getStartedNotice, getStartedSteps, reactGetStartedSteps } from "./get-started.constant.ts"
import type { Renderer } from "../../platform/platforms/platforms.schema.ts"
import { Match } from "effect"

const Step = <Msg>(h: Html.H<Msg>, index: number, title: string, children: ReadonlyArray<Input<Msg>>) =>
  HStack(h.section, { gap: "4", align: "start" }).children(
    Section(h.span, { surface: "muted", pad: "1" })
      .attr("aria-hidden", "true")
      .attr("style", "min-width:2rem;text-align:center;border-radius:9999px")
      .children(Text(h.span, { size: "2", weight: "semibold" }).children(String(index))),
    StackItem(VStack(h.div, { gap: "3" }), { grow: true })
      .attr("style", "min-width:0")
      .children(Text(h.h2, { size: "4", weight: "semibold" }).children(title), ...children)
  )

export const GetStartedPage = <Msg>(h: Html.H<Msg>, renderer: Renderer) => [
  ...Blocks(h, "notice", [getStartedNotice], false),
  ...Match.value(renderer)
    .pipe(
      Match.when("react", () => reactGetStartedSteps),
      Match.orElse(() => getStartedSteps)
    )
    .map((step, index) => Step(h, index + 1, step.heading, Blocks(h, `step-${renderer}-${index}`, step.blocks, true)))
]
