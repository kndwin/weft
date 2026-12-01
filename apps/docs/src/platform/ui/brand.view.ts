import type { Html } from "@effect/ui/html"
import { effectMark } from "./brand.constant.ts"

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
