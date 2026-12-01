import { Button } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import { getAtForIndex, getCurrentIndex, getOffset, getPlayhead } from "./timeline.pure.ts"
import { mapTimeToLabel } from "./timeline.pure.map.ts"
import { FollowPlayhead } from "./timeline.command.ts"
import type { Clip, StepDirection } from "./timeline.schema.ts"

export interface TimelineInput<Msg> {
  readonly title: string
  readonly scenario: string
  readonly clips: ReadonlyArray<Clip>
  readonly at: number | null
  readonly from: number
  readonly onRun: () => Msg
  readonly onStep: (direction: StepDirection) => Msg
  readonly onScrub: (at: number) => Msg
}

const lane = 96
const clipWidth = 160
const gap = 12
const slot = clipWidth + gap
const rulerHeight = 26
const clipHeight = 52

const css = (rules: Readonly<Record<string, string | number>>) =>
  Object.entries(rules)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")

const when = <A>(condition: boolean, yes: () => A, no: () => A) =>
  Match.value(condition).pipe(Match.when(true, yes), Match.orElse(no))

const ClipBox = <Msg>(h: Html.H<Msg>, clip: Clip, index: number, current: number) =>
  h.div
    .attr(
      "style",
      css({
        position: "absolute",
        top: `${rulerHeight + 8}px`,
        left: `${index * slot}px`,
        width: `${clipWidth}px`,
        height: `${clipHeight}px`,
        overflow: "hidden",
        "box-sizing": "border-box",
        padding: "4px 8px",
        "border-radius": "6px",
        border: "1px solid var(--accent-9)",
        background: when(
          index === current,
          () => "var(--accent-9)",
          () => "color-mix(in oklch, var(--accent-9) 8%, var(--gray-1))"
        ),
        color: when(
          index === current,
          () => "var(--accent-contrast)",
          () => "inherit"
        ),
        opacity: when(
          index > current,
          () => 0.35,
          () => 1
        ),
        "pointer-events": "none"
      })
    )
    .children(
      h.div
        .attr(
          "style",
          css({
            "font-size": "11px",
            "font-weight": 600,
            "white-space": "nowrap",
            overflow: "hidden",
            "text-overflow": "ellipsis",
            "font-family": "var(--font-mono)"
          })
        )
        .children(clip.tag),
      h.div
        .attr(
          "style",
          css({
            display: "flex",
            "justify-content": "space-between",
            gap: "6px",
            "font-size": "11px",
            opacity: 0.7,
            "white-space": "nowrap",
            "font-family": "var(--font-mono)"
          })
        )
        .children(
          h.span.attr("style", css({ overflow: "hidden", "text-overflow": "ellipsis" })).children(clip.payload || " "),
          h.span(`#${clip.seq}`)
        )
    )

const Stamp = <Msg>(h: Html.H<Msg>, clips: ReadonlyArray<Clip>, clip: Clip, index: number) =>
  Text(h.span, { size: "1", tone: "muted", mono: true })
    .attr("style", css({ position: "absolute", top: "4px", left: `${index * slot}px`, "white-space": "nowrap" }))
    .children(mapTimeToLabel({ at: getOffset({ clips, at: clip.at }) }))

const Track = <Msg>(h: Html.H<Msg>, input: TimelineInput<Msg>) => {
  const clips = input.clips
  const current = getCurrentIndex({ clips, at: input.at })
  const width = Math.max(clips.length, 1) * slot
  const playhead = Math.max(0, (current + 1) * slot - gap / 2)
  return h.div.attr("style", css({ display: "flex", "align-items": "stretch" })).children(
    Text(h.div, { size: "1", tone: "muted", mono: true })
      .attr(
        "style",
        css({
          flex: `0 0 ${lane}px`,
          "padding-top": `${rulerHeight + 8 + clipHeight / 2 - 8}px`,
          overflow: "hidden",
          "text-overflow": "ellipsis"
        })
      )
      .children(input.title),
    h.div
      .attr("data-loom-track", "")
      .attr("style", css({ flex: "1 1 0", "min-width": 0, "overflow-x": "auto", "padding-bottom": "4px" }))
      .onMount(
        FollowPlayhead({
          left: Math.max(0, current) * slot,
          right: (Math.max(0, current) + 1) * slot
        })
      )
      .children(
        h.div
          .attr(
            "style",
            css({
              position: "relative",
              width: `${width}px`,
              "min-width": "100%",
              height: `${rulerHeight + 8 + clipHeight + 12}px`,
              "border-bottom": "1px solid var(--gray-6)"
            })
          )
          .children(
            ...clips.map((clip, index) => Stamp(h, clips, clip, index)),
            ...clips.map((clip, index) => ClipBox(h, clip, index, current)),
            h.div.attr(
              "style",
              css({
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${playhead}px`,
                width: "2px",
                background: "var(--accent-9)",
                "pointer-events": "none"
              })
            ),
            h.input
              .attr("type", "range")
              .attr("aria-label", "Playhead")
              .attr("min", "-1")
              .attr("max", String(clips.length - 1))
              .attr("step", "1")
              .attr(
                "style",
                css({
                  position: "absolute",
                  top: 0,
                  left: `${-slot / 2}px`,
                  width: `${width}px`,
                  height: "100%",
                  margin: 0,
                  opacity: 0,
                  cursor: "ew-resize"
                })
              )
              .value(String(current))
              .on("input", ({ value }) => input.onScrub(getAtForIndex({ clips, index: Number(value) })))
          )
      )
  )
}

const Transport = <Msg>(h: Html.H<Msg>, input: TimelineInput<Msg>) =>
  HStack(h.div, { justify: "between", gap: "3", wrap: true }).children(
    HStack(h.div, { gap: "2" }).children(
      Text(h.span, { mono: true }).children(
        when(
          input.scenario === "",
          () => "playground",
          () => input.scenario
        )
      ),
      Text(h.span, { tone: "muted" })
        .attr("data-loom-messages", String(input.clips.filter((clip) => clip.seq > input.from).length))
        .children(`· ${input.clips.length} messages`)
    ),
    HStack(h.div, { gap: "2" }).children(
      Button(h, { size: "1", label: "Start", onPress: input.onStep("start"), children: "⏮" }),
      Button(h, { size: "1", label: "Previous message", onPress: input.onStep("back"), children: "◀" }),
      Button(h, { size: "1", tone: "primary", onPress: input.onRun(), children: "▶ Run" }),
      Button(h, { size: "1", label: "Next message", onPress: input.onStep("forward"), children: "▶|" }),
      Text(h.span, { size: "2", tone: "muted", mono: true }).children(
        `${mapTimeToLabel({ at: getPlayhead({ clips: input.clips, at: input.at }) })} / ${mapTimeToLabel({
          at: getPlayhead({ clips: input.clips, at: null })
        })}`
      )
    )
  )

export const Timeline = <Msg>(h: Html.H<Msg>, input: TimelineInput<Msg>) =>
  VStack(h.section, { gap: "4", align: "stretch" })
    .attr("style", css({ padding: "12px 16px 28px" }))
    .children(Transport(h, input), Track(h, input))
