import { Button } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import { Mount } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { Match, Option } from "effect"
import { getControls } from "../../feature/controls/controls.pure.ts"
import type { Control } from "../../feature/controls/controls.schema.ts"
import { getCurrentClip, getSeqAt } from "../../feature/timeline/timeline.pure.ts"
import type { Clip } from "../../feature/timeline/timeline.schema.ts"
import { LoomCanvas } from "../canvas/canvas.command.ts"
import { EmbedDef } from "./embed.define.ts"
import { type EmbedModel, EmbedMessageSchema } from "./embed.schema.ts"

type H = Html.H<typeof EmbedMessageSchema.Type>

const css = (rules: Readonly<Record<string, string | number>>) =>
  Object.entries(rules)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")

const when = <A>(condition: boolean, yes: () => A, no: () => A) =>
  Match.value(condition).pipe(Match.when(true, yes), Match.orElse(no))

const border = "1px solid var(--gray-6)"

const field = css({
  "box-sizing": "border-box",
  width: "9rem",
  padding: "2px 6px",
  "border-radius": "6px",
  border,
  background: "var(--gray-1)",
  color: "var(--gray-12)",
  font: "inherit",
  "font-size": "12px"
})

const ScenarioTab = (h: H, model: EmbedModel, scenario: string, text: string) =>
  Button(h, {
    size: "1",
    tone: when(
      model.scenario === scenario,
      () => "neutral" as const,
      () => "ghost" as const
    ),
    pressed: model.scenario === scenario,
    onPress: EmbedMessageSchema.PressedScenario({ scenario }),
    children: text
  })

const Toolbar = EmbedDef.fragment((h, model: EmbedModel) =>
  HStack(h.div, { justify: "between", align: "start", gap: "2" })
    .attr("style", css({ padding: "8px 12px", "border-bottom": border }))
    .children(
      HStack(h.div, { gap: "1", wrap: true })
        .attr("role", "group")
        .attr("aria-label", "Scenarios")
        .attr("style", css({ flex: "1 1 0", "min-width": 0 }))
        .children(
          ScenarioTab(h, model, "", "Playground"),
          ...h.props.scenarios.map((scenario) => ScenarioTab(h, model, scenario, scenario))
        ),
      Button(h, {
        size: "1",
        tone: "primary",
        onPress: EmbedMessageSchema.PressedRun(),
        children: when(
          model.scenario === "",
          () => "↺ Reset",
          () => "▶ Replay"
        )
      })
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

const current = (model: EmbedModel) =>
  Option.match(getCurrentClip({ clips: model.clips, at: model.at }), { onNone: () => -1, onSome: (clip) => clip.seq })

const ClipChip = (h: H, model: EmbedModel, clip: Clip) =>
  Button(h, {
    size: "1",
    tone: when(
      clip.seq === current(model),
      () => "neutral" as const,
      () => "ghost" as const
    ),
    pressed: clip.seq === current(model),
    label: `Message ${clip.seq}: ${clip.tag}`,
    onPress: EmbedMessageSchema.PressedClip({ at: clip.at }),
    children: `#${clip.seq} ${clip.tag}`
  })

const Messages = EmbedDef.fragment((h, model: EmbedModel) =>
  HStack(h.div, { gap: "2", justify: "between" })
    .attr("style", css({ padding: "8px 12px" }))
    .children(
      HStack(h.div, { gap: "1", wrap: true })
        .attr("data-loom-messages", String(model.clips.filter((clip) => clip.seq > model.from).length))
        .children(
          ...when<ReadonlyArray<Input<typeof EmbedMessageSchema.Type>>>(
            model.clips.length === 0,
            () => [
              Text(h.span, { size: "1", tone: "muted" }).children(
                when(
                  model.scenario === "",
                  () => "Interact with it: every message it handles shows up here.",
                  () => "Running the scenario…"
                )
              )
            ],
            () => model.clips.map((clip) => ClipChip(h, model, clip))
          )
        ),
      HStack(h.div, { gap: "1" }).children(
        Button(h, {
          size: "1",
          tone: "ghost",
          label: "Previous message",
          onPress: EmbedMessageSchema.PressedStep({ direction: "back" }),
          children: "◀"
        }),
        Button(h, {
          size: "1",
          tone: "ghost",
          label: "Next message",
          onPress: EmbedMessageSchema.PressedStep({ direction: "forward" }),
          children: "▶"
        }),
        Button(h, {
          size: "1",
          tone: "ghost",
          label: "Latest",
          onPress: EmbedMessageSchema.PressedStep({ direction: "end" }),
          children: "▶|"
        })
      )
    )
)

const ControlInput = (h: H, control: Control) =>
  Match.value(control.kind).pipe(
    Match.when("boolean", () =>
      Button(h, {
        size: "1",
        tone: when(
          control.value === "true",
          () => "primary" as const,
          () => "neutral" as const
        ),
        label: control.name,
        onPress: EmbedMessageSchema.EditedArg({
          name: control.name,
          kind: "boolean",
          value: String(control.value !== "true")
        }),
        children: control.value
      })
    ),
    Match.when("json", () => Text(h.span, { size: "1", mono: true, tone: "muted" }).children(control.value)),
    Match.orElse((kind) =>
      h.input
        .attr("aria-label", control.name)
        .attr(
          "type",
          when(
            kind === "number",
            () => "number",
            () => "text"
          )
        )
        .attr("style", field)
        .attr("value", control.value)
        .on("change", ({ value }) =>
          EmbedMessageSchema.EditedArg({
            name: control.name,
            kind: when(
              kind === "number",
              () => "number" as const,
              () => "text" as const
            ),
            value
          })
        )
    )
  )

const Controls = EmbedDef.fragment((h, model: EmbedModel) =>
  HStack(h.div, { gap: "4", wrap: true })
    .attr("style", css({ padding: "8px 12px", "border-top": border }))
    .children(
      ...getControls({ args: model.args }).map((control) =>
        HStack(h.label, { gap: "2" }).children(
          Text(h.span, { size: "1", mono: true, tone: "muted" }).children(control.name),
          ControlInput(h, control)
        )
      )
    )
)

const State = EmbedDef.fragment((h, model: EmbedModel) =>
  Option.match(getCurrentClip({ clips: model.clips, at: model.at }), {
    onNone: () => h.div,
    onSome: (clip) =>
      VStack(h.div, { gap: "1", align: "stretch" })
        .attr("style", css({ padding: "8px 12px", "border-top": border }))
        .children(
          Text(h.div, { size: "1", tone: "muted", mono: true }).children(
            `${h.props.title} after #${clip.seq} ${clip.tag}${when(
              clip.payload === "",
              () => "",
              () => ` ${clip.payload}`
            )}`
          ),
          Text(h.pre, { size: "1", mono: true })
            .attr("style", css({ margin: 0, "max-height": "10rem", overflow: "auto", "white-space": "pre-wrap" }))
            .children(clip.model)
        )
  })
)

export const view = EmbedDef.view((h, model) =>
  h.div
    .attr("data-loom-embed", h.props.title)
    .attr(
      "style",
      css({ border, "border-radius": "var(--radius-3, 8px)", overflow: "hidden", background: "var(--gray-1)" })
    )
    .children(
      Toolbar(h, model),
      Stage(h, model),
      Messages(h, model),
      ...when(
        model.scenario === "" && model.at === null,
        () => [Controls(h, model)],
        () => []
      ),
      State(h, model)
    )
)
