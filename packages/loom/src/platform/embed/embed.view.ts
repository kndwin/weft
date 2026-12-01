import { HStack } from "@weft/components/layout/stack"
import { Select } from "@weft/components/select"
import { Text } from "@weft/components/text"
import { Mount } from "@effect/ui"
import { Match } from "effect"
import { getSeqAt } from "../../feature/timeline/timeline.pure.ts"
import { Timeline } from "../../feature/timeline/timeline.view.ts"
import { LoomCanvas } from "../canvas/canvas.command.ts"
import { EmbedDef } from "./embed.define.ts"
import { type EmbedModel, EmbedMessageSchema } from "./embed.schema.ts"

const css = (rules: Readonly<Record<string, string | number>>) =>
  Object.entries(rules)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")

const when = <A>(condition: boolean, yes: () => A, no: () => A) =>
  Match.value(condition).pipe(Match.when(true, yes), Match.orElse(no))

const border = "1px solid var(--gray-6)"

const playground = "Playground"

const Toolbar = EmbedDef.fragment((h, model: EmbedModel) =>
  HStack(h.div, { justify: "between", gap: "3" })
    .attr("style", css({ padding: "8px 12px", "border-bottom": border }))
    .children(
      h.div.children(
        Select(h, {
          key: "scenario",
          label: "Example",
          value: when(
            model.scenario === "",
            () => playground,
            () => model.scenario
          ),
          items: [playground, ...h.props.scenarios].map((value) => ({ value, label: value })),
          onPick: ({ value }) =>
            EmbedMessageSchema.PressedScenario({
              scenario: when(
                value === null || value === playground,
                () => "",
                () => value ?? ""
              )
            })
        })
      ),
      Text(h.span, { size: "1", tone: "muted", mono: true }).children(h.props.title)
    )
)

const Stage = EmbedDef.fragment((h, model: EmbedModel) =>
  h.div
    .attr(
      "style",
      css({
        display: "grid",
        "place-items": "center",
        "min-height": "160px",
        padding: "32px 16px",
        "background-image": "radial-gradient(circle, var(--gray-6) 1px, transparent 1px)",
        "background-size": "16px 16px",
        "border-bottom": border
      })
    )
    .children(
      h.div
        .attr("style", css({ "max-width": "100%" }))
        .attr("data-loom-canvas", "")
        .onMount(
          LoomCanvas({
            title: h.props.title,
            scenario: model.scenario,
            renderer: h.props.renderer,
            run: model.run,
            seq: Match.value(model.at).pipe(
              Match.when(null, () => null),
              Match.orElse((at) => getSeqAt({ clips: model.clips, at }))
            ),
            edit: model.edit,
            devtools: false
          }).pipe(Mount.map((recording) => EmbedMessageSchema.Recorded(recording)))
        )
    )
)

const EmbedTimeline = EmbedDef.fragment((h, model: EmbedModel) =>
  h.div.children(
    Timeline(h, {
      title: h.props.title,
      scenario: model.scenario,
      clips: model.clips,
      at: model.at,
      from: model.from,
      onRun: () => EmbedMessageSchema.PressedRun(),
      onStep: (direction) => EmbedMessageSchema.PressedStep({ direction }),
      onScrub: (at) => EmbedMessageSchema.Scrubbed({ at })
    })
  )
)

export const view = EmbedDef.view((h, model) =>
  h.div
    .attr("data-loom-embed", h.props.title)
    .attr(
      "style",
      css({ border, "border-radius": "var(--radius-3, 8px)", overflow: "hidden", background: "var(--gray-1)" })
    )
    .children(Toolbar(h, model), Stage(h, model), EmbedTimeline(h, model))
)
