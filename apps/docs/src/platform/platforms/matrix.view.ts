import { Section } from "@weft/components/layout/section"
import { VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import { Heading } from "../ui/ui.view.ts"

const cell = "padding:0.375rem 0.75rem;text-align:start;border-bottom:1px solid var(--gray-4)"

const Mark = <Msg>(h: Html.H<Msg>, supported: boolean) =>
  h.td.attr("style", `${cell};text-align:center`).children(
    Match.value(supported).pipe(
      Match.when(true, () => Text(h.span, { size: "2" }).attr("aria-label", "Yes").children("●")),
      Match.orElse(() => Text(h.span, { size: "2", tone: "muted" }).attr("aria-label", "Not yet").children("–"))
    )
  )

export const PlatformMatrix = <Msg>(
  h: Html.H<Msg>,
  options: {
    readonly rows: ReadonlyArray<{
      readonly title: string
      readonly href: string
      readonly terminal: boolean
      readonly native: boolean
    }>
  }
) =>
  VStack(h.section, { gap: "3" }).children(
    Heading(h, "Support"),
    Text(h.p, { tone: "muted" }).children(
      `${options.rows.filter((row) => row.terminal).length} of ${options.rows.length} components render in a terminal, ${options.rows.filter((row) => row.native).length} on iOS and Android.`
    ),
    Section(h.div, { surface: "card", pad: "2" }).children(
      h.table.attr("style", "width:100%;border-collapse:collapse;font-size:var(--text-2)").children(
        h.thead.children(
          h.tr.children(
            ...["Component", "Web", "Terminal", "iOS & Android"].map((label, index) =>
              h.th
                .attr(
                  "style",
                  Match.value(index).pipe(
                    Match.when(0, () => cell),
                    Match.orElse(() => `${cell};text-align:center`)
                  )
                )
                .children(Text(h.span, { size: "2", weight: "semibold" }).children(label))
            )
          )
        ),
        h.tbody.children(
          ...options.rows.map((row) =>
            h.tr.children(
              h.td.attr("style", cell).children(h.a.attr("href", row.href).children(row.title)),
              Mark(h, true),
              Mark(h, row.terminal),
              Mark(h, row.native)
            )
          )
        )
      )
    )
  )
