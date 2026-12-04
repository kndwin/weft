import type { Html } from "effect/ui/html"
import { Match } from "effect"
import { brandLogos, brandMonograms, effectMark } from "./brand.constant.ts"

const mark = <Msg>(h: Html.H<Msg>, viewBox: string, size: number) =>
  h.svg
    .attr("viewBox", viewBox)
    .attr("width", String(size))
    .attr("height", String(size))
    .attr("aria-hidden", "true")
    .attr("style", "flex:none;vertical-align:-0.15em")

export const EffectMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  mark(h, "0 0 996 1000", size).attr("fill", "currentColor").children(h.path.attr("d", effectMark))

export const ReactMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  mark(h, "-11.5 -10.23 23 20.46", size).children(
    h.circle.attr("r", "2.05").attr("fill", "currentColor"),
    h.g
      .attr("stroke", "currentColor")
      .attr("stroke-width", "1")
      .attr("fill", "none")
      .children(
        h.ellipse.attr("rx", "11").attr("ry", "4.2"),
        h.ellipse.attr("rx", "11").attr("ry", "4.2").attr("transform", "rotate(60)"),
        h.ellipse.attr("rx", "11").attr("ry", "4.2").attr("transform", "rotate(120)")
      )
  )

export const ShadcnMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  mark(h, "0 0 256 256", size)
    .attr("fill", "none")
    .attr("stroke", "currentColor")
    .attr("stroke-width", "28")
    .attr("stroke-linecap", "round")
    .children(
      h.line.attr("x1", "208").attr("y1", "128").attr("x2", "128").attr("y2", "208"),
      h.line.attr("x1", "192").attr("y1", "40").attr("x2", "40").attr("y2", "192")
    )

export const AstryxMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  mark(h, "0 0 24 24", size)
    .attr("fill", "none")
    .attr("stroke", "currentColor")
    .attr("stroke-width", "2.6")
    .attr("stroke-linecap", "round")
    .children(
      h.line.attr("x1", "12").attr("y1", "3").attr("x2", "12").attr("y2", "21"),
      h.line.attr("x1", "4.2").attr("y1", "7.5").attr("x2", "19.8").attr("y2", "16.5"),
      h.line.attr("x1", "4.2").attr("y1", "16.5").attr("x2", "19.8").attr("y2", "7.5")
    )

export const SwatchMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  mark(h, "0 0 16 16", size).children(
    h.circle.attr("cx", "8").attr("cy", "8").attr("r", "6").attr("fill", "var(--accent-9)")
  )

const LogoMark = <Msg>(h: Html.H<Msg>, path: string, size: number) =>
  mark(h, "0 0 24 24", size).attr("fill", "currentColor").children(h.path.attr("d", path))

const MonogramMark = <Msg>(h: Html.H<Msg>, letters: string, size: number) =>
  mark(h, "0 0 24 24", size).children(
    h.rect
      .attr("x", "1.5")
      .attr("y", "1.5")
      .attr("width", "21")
      .attr("height", "21")
      .attr("rx", "6")
      .attr("fill", "none")
      .attr("stroke", "currentColor")
      .attr("stroke-width", "2"),
    h.svgText
      .attr("x", "12")
      .attr("y", "16.2")
      .attr("text-anchor", "middle")
      .attr("fill", "currentColor")
      .attr(
        "font-size",
        Match.value(letters.length).pipe(
          Match.when(1, () => "12.5"),
          Match.orElse(() => "9")
        )
      )
      .attr("font-weight", "700")
      .attr("font-family", "system-ui, sans-serif")
      .children(letters)
  )

export const ThemeMark = <Msg>(h: Html.H<Msg>, name: string, size = 16) => {
  if (name === "shadcn") {
    return ShadcnMark(h, size)
  }
  if (name === "astryx") {
    return AstryxMark(h, size)
  }
  const logo = brandLogos[name]
  if (logo !== undefined) {
    return LogoMark(h, logo, size)
  }
  const letters = brandMonograms[name]
  if (letters !== undefined) {
    return MonogramMark(h, letters, size)
  }
  return SwatchMark(h, size)
}

const outline = <Msg>(h: Html.H<Msg>, size: number) =>
  mark(h, "0 0 24 24", size)
    .attr("fill", "none")
    .attr("stroke", "currentColor")
    .attr("stroke-width", "2")
    .attr("stroke-linecap", "round")
    .attr("stroke-linejoin", "round")

export const WebMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  outline(h, size).children(
    h.circle.attr("cx", "12").attr("cy", "12").attr("r", "9"),
    h.path.attr("d", "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18")
  )

export const TerminalMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  outline(h, size).children(
    h.rect.attr("x", "3").attr("y", "4").attr("width", "18").attr("height", "16").attr("rx", "2"),
    h.path.attr("d", "M7 9l3 3-3 3M12 15h5")
  )

export const AppleMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  outline(h, size).children(
    h.path.attr(
      "d",
      "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"
    ),
    h.path.attr("d", "M10 2c1 .5 2 2 2 5")
  )

export const AndroidMark = <Msg>(h: Html.H<Msg>, size = 16) =>
  outline(h, size).children(
    h.path.attr("d", "M4 17a8 8 0 0 1 16 0ZM7.5 10.5 5.5 7M16.5 10.5l2-3.5"),
    h.circle.attr("cx", "9").attr("cy", "13.5").attr("r", ".6").attr("fill", "currentColor"),
    h.circle.attr("cx", "15").attr("cy", "13.5").attr("r", ".6").attr("fill", "currentColor")
  )

export const PlatformMark = <Msg>(h: Html.H<Msg>, platform: string, size = 16) =>
  Match.value(platform).pipe(
    Match.when("terminal", () => TerminalMark(h, size)),
    Match.when("ios", () => AppleMark(h, size)),
    Match.when("android", () => AndroidMark(h, size)),
    Match.orElse(() => WebMark(h, size))
  )
