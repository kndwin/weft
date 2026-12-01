import { Button } from "@weft/components/button"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match, Option } from "effect"
import {
  getClipRows,
  getCurrentClip,
  getDuration,
  getOffset,
  getPercent,
  getPlayhead,
  getTicks
} from "./timeline.pure.ts"
import { mapTimeToLabel } from "./timeline.pure.map.ts"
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
const defaultGap = 400
const minClipWidth = 120

const css = (rules: Readonly<Record<string, string | number>>) =>
  Object.entries(rules)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")

const when = <A>(condition: boolean, yes: () => A, no: () => A) =>
  Match.value(condition).pipe(Match.when(true, yes), Match.orElse(no))

const Ruler = <Msg>(h: Html.H<Msg>, clips: ReadonlyArray<Clip>) => {
  const duration = getDuration({ clips })
  return h.div
    .attr("style", css({ position: "relative", height: "26px", "border-bottom": "1px solid var(--gray-6)" }))
    .children(
      ...getTicks({ duration }).map((tick) =>
        h.div
          .attr(
            "style",
            css({
              position: "absolute",
              bottom: 0,
              left: `${getPercent({ clips, at: tick.at })}%`,
              height: when(
                tick.major,
                () => "10px",
                () => "5px"
              ),
              "border-left": "1px solid var(--gray-6)"
            })
          )
          .children(
            ...when(
              tick.major,
              () => [
                Text(h.span, { size: "1", tone: "muted", mono: true })
                  .attr("style", css({ position: "absolute", bottom: "12px", left: "-18px" }))
                  .children(mapTimeToLabel({ at: tick.at }))
              ],
              () => []
            )
          )
      )
    )
}

const ClipBox = <Msg>(
  h: Html.H<Msg>,
  clips: ReadonlyArray<Clip>,
  clip: Clip,
  index: number,
  row: number,
  playhead: number,
  current: number
) => {
  const offset = getOffset({ clips, at: clip.at })
  const next = Option.match(Option.fromNullishOr(clips[index + 1]), {
    onNone: () => offset + defaultGap,
    onSome: (after) => getOffset({ clips, at: after.at })
  })
  const active = clip.seq === current
  return h.div
    .attr(
      "style",
      css({
        position: "absolute",
        top: `${8 + row * 44}px`,
        left: `${getPercent({ clips, at: offset })}%`,
        width: `max(${minClipWidth}px, calc(${getPercent({ clips, at: next - offset })}% - 4px))`,
        "max-width": `${clipWidth}px`,
        overflow: "hidden",
        "box-sizing": "border-box",
        padding: "4px 8px",
        "border-radius": "6px",
        border: "1px solid var(--accent-9)",
        background: when(
          active,
          () => "var(--accent-9)",
          () => "color-mix(in oklch, var(--accent-9) 8%, var(--gray-1))"
        ),
        color: when(
          active,
          () => "var(--accent-contrast)",
          () => "inherit"
        ),
        opacity: when(
          offset > playhead,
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
          css({ "font-size": "11px", "font-weight": 600, "white-space": "nowrap", "font-family": "var(--font-mono)" })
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
        .children(h.span(clip.payload || " "), h.span(`#${clip.seq}`))
    )
}

const Track = <Msg>(h: Html.H<Msg>, input: TimelineInput<Msg>) => {
  const clips = input.clips
  const playhead = getPlayhead({ clips, at: input.at })
  const duration = getDuration({ clips })
  const rows = getClipRows({ clips })
  const current = Option.match(getCurrentClip({ clips, at: input.at }), { onNone: () => -1, onSome: (c) => c.seq })
  return h.div.attr("style", css({ position: "relative", "padding-left": `${lane}px` })).children(
    Ruler(h, clips),
    h.div
      .attr("style", css({ position: "relative", height: "98px", "border-bottom": "1px solid var(--gray-6)" }))
      .children(
        Text(h.div, { size: "1", tone: "muted", mono: true })
          .attr("style", css({ position: "absolute", left: `-${lane - 12}px`, top: "40px" }))
          .children(input.title),
        ...clips.map((clip, index) => ClipBox(h, clips, clip, index, rows[index] ?? 0, playhead, current))
      ),
    h.div.attr(
      "style",
      css({
        position: "absolute",
        top: 0,
        bottom: "-12px",
        left: `calc(${lane}px + (100% - ${lane}px) * ${getPercent({ clips, at: playhead }) / 100})`,
        width: "2px",
        background: "var(--accent-9)",
        "pointer-events": "none"
      })
    ),
    Text(h.div, { size: "1", mono: true })
      .attr(
        "style",
        css({
          position: "absolute",
          top: "-4px",
          left: `calc(${lane}px + (100% - ${lane}px) * ${getPercent({ clips, at: playhead }) / 100})`,
          transform: "translateX(-50%)",
          padding: "1px 6px",
          "border-radius": "4px",
          background: "var(--accent-9)",
          color: "var(--accent-contrast)",
          "pointer-events": "none"
        })
      )
      .children(mapTimeToLabel({ at: playhead })),
    h.input
      .attr("type", "range")
      .attr("aria-label", "Playhead")
      .attr("min", "-1")
      .attr("max", String(duration))
      .attr("step", "1")
      .attr(
        "style",
        css({
          position: "absolute",
          inset: 0,
          left: `${lane}px`,
          width: `calc(100% - ${lane}px)`,
          height: "100%",
          margin: 0,
          opacity: 0,
          cursor: "ew-resize"
        })
      )
      .value(String(playhead))
      .on("input", ({ value }) => input.onScrub(Number(value)))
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
