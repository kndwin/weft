import { Button } from "@weft/components/button"
import { Grid } from "@weft/components/layout/grid"
import { Section } from "@weft/components/layout/section"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "effect/ui/html"
import type { Input } from "effect/ui/View"
import type { Vars } from "../../platform/theme/theme.schema.ts"
import { ThemeMark } from "../../platform/ui/brand.view.ts"
import { sheetRadii, sheetSpacing, sheetSwatches } from "./theming.constant.ts"

const getFirstFont = (value: string | undefined) => (value ?? "").split(",")[0]!.replaceAll('"', "").trim()

const SheetCard = <Msg>(h: Html.H<Msg>, title: string, note: string, children: ReadonlyArray<Input<Msg, never>>) =>
  Section(h.div, { surface: "card", pad: "4", gap: "4" })
    .attr("style", "border-radius:var(--radius-container)")
    .children(
      HStack(h.div, { justify: "between", gap: "3" }).children(
        Text(h.span, { size: "1", tone: "muted", mono: true, caps: true }).children(title),
        Text(h.span, { size: "1", tone: "muted", mono: true, caps: true }).children(note)
      ),
      ...children
    )

const Swatch = <Msg>(h: Html.H<Msg>, label: string, token: string, vars: Vars) =>
  VStack(h.div, { gap: "0" })
    .attr("style", "border:1px solid var(--gray-6);border-radius:min(var(--radius-control), 12px);overflow:hidden")
    .children(
      h.div.attr("style", `height:56px;background:var(${token})`).attr("aria-hidden", "true"),
      HStack(h.div, { justify: "between", gap: "2", padX: "3", padY: "2" }).children(
        Text(h.span, { size: "1", mono: true, caps: true }).children(label),
        Text(h.span, { size: "1", tone: "muted", mono: true }).children(vars[token] ?? "")
      )
    )

const RatioBar = <Msg>(h: Html.H<Msg>) =>
  h.div
    .attr("aria-hidden", "true")
    .attr(
      "style",
      "display:flex;height:12px;border-radius:var(--radius-full);overflow:hidden;border:1px solid var(--gray-6)"
    )
    .children(
      h.div.attr("style", "flex:48;background:var(--gray-1)"),
      h.div.attr("style", "flex:26;background:var(--gray-12)"),
      h.div.attr("style", "flex:16;background:var(--gray-4)"),
      h.div.attr("style", "flex:10;background:var(--accent-9)")
    )

const TypeRow = <Msg>(h: Html.H<Msg>, sample: Input<Msg, never>, note: string) =>
  HStack(h.div, { justify: "between", align: "baseline", gap: "3", wrap: true }).children(
    sample,
    Text(h.span, { size: "1", tone: "muted", mono: true }).children(note)
  )

const RadiusTile = <Msg>(h: Html.H<Msg>, label: string, token: string, vars: Vars) =>
  VStack(h.div, { gap: "2", align: "center", padY: "3" })
    .attr(
      "style",
      "border:1px solid var(--gray-6);border-radius:min(var(--radius-control), 12px);background:var(--gray-2)"
    )
    .children(
      h.div
        .attr("aria-hidden", "true")
        .attr(
          "style",
          `width:40px;height:40px;background:var(--accent-3);border-top:3px solid var(--accent-9);border-left:3px solid var(--accent-9);border-top-left-radius:min(var(${token}), 40px)`
        ),
      Text(h.span, { size: "1", mono: true }).children(vars[token] ?? ""),
      Text(h.span, { size: "1", tone: "muted" }).children(label)
    )

export const ThemeSheet = <Msg>(h: Html.H<Msg>, name: string, vars: Vars) =>
  VStack(h.div, { gap: "4" }).children(
    Section(h.div, { surface: "card", pad: "4" })
      .attr("style", "border-radius:var(--radius-container);background:var(--accent-9);color:var(--accent-contrast)")
      .children(
        HStack(h.div, { justify: "between", gap: "3" }).children(
          VStack(h.div, { gap: "1" }).children(
            Text(h.span, { size: "1", mono: true, caps: true })
              .attr("style", "color:inherit;opacity:0.75")
              .children("Brand system"),
            Text(h.span, { size: "6", weight: "semibold", display: true })
              .attr("style", "color:inherit;letter-spacing:-0.02em")
              .children(name)
          ),
          ThemeMark(h, name, 40)
        )
      ),
    Grid(h.div, { columns: "2", gap: "4" }).children(
      SheetCard(h, "Color system", "canvas · ink · surface · accent", [
        RatioBar(h),
        Grid(h.div, { columns: "2", gap: "3" }).children(
          ...sheetSwatches.map((swatch) => Swatch(h, swatch.label, swatch.token, vars))
        )
      ]),
      SheetCard(h, "Type scale", `${getFirstFont(vars["--font-display"])} + ${getFirstFont(vars["--font-body"])}`, [
        TypeRow(
          h,
          Text(h.span, { size: "6", weight: "semibold", display: true })
            .attr("style", "letter-spacing:-0.02em")
            .children("Display H1"),
          `${vars["--text-6"]} / ${vars["--weight-semibold"]}`
        ),
        TypeRow(
          h,
          Text(h.span, { size: "4", weight: "medium", display: true }).children("Section heading"),
          `${vars["--text-4"]} / ${vars["--weight-medium"]}`
        ),
        TypeRow(
          h,
          Text(h.span, { size: "3" }).children(`Body · ${getFirstFont(vars["--font-body"])}`),
          `${vars["--text-3"]} / ${vars["--weight-regular"]}`
        ),
        TypeRow(
          h,
          Text(h.span, { size: "1", mono: true, caps: true, tone: "accent" }).children("Meta · 0123456789"),
          getFirstFont(vars["--font-mono"])
        )
      ]),
      SheetCard(h, "UI primitives", "radius & controls", [
        HStack(h.div, { gap: "2", wrap: true }).children(
          Button(h, { tone: "primary", children: "Primary" }),
          Button(h, { tone: "neutral", children: "Secondary" }),
          Button(h, { tone: "ghost", children: "Ghost" })
        ),
        Grid(h.div, { columns: "4", gap: "2" }).children(
          ...sheetRadii.map((radius) => RadiusTile(h, radius.label, radius.token, vars))
        )
      ]),
      SheetCard(h, "Spacing scale", `base ${vars["--spacing-1"]}`, [
        HStack(h.div, { gap: "2", align: "end" }).children(
          ...sheetSpacing.map((step) =>
            VStack(h.div, { gap: "1", align: "center" }).children(
              h.div
                .attr("aria-hidden", "true")
                .attr(
                  "style",
                  `width:var(--spacing-${step});height:calc(var(--spacing-${step}) * 1.5);min-width:4px;background:var(--accent-9);border-radius:min(var(--radius-check), 4px)`
                ),
              Text(h.span, { size: "1", tone: "muted", mono: true }).children(step)
            )
          )
        )
      ])
    )
  )
