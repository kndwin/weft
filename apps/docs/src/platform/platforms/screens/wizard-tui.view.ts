import type { OpenTui } from "@effect/ui-opentui"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { ProgressTui } from "@weft/components/progress-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const steps = ["Account", "Workspace", "Plan", "Review"]
const current = 1

const Step = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  name: string,
  index: number
) =>
  Match.value(Math.sign(index - current)).pipe(
    Match.when(-1, () =>
      TextTui(h, look, { tone: "accent", children: `✓ ${index + 1}. ${name}` })
    ),
    Match.when(0, () =>
      TextTui(h, look, {
        weight: "semibold",
        children: `▸ ${index + 1}. ${name}`
      })
    ),
    Match.orElse(() =>
      TextTui(h, look, { tone: "muted", children: `○ ${index + 1}. ${name}` })
    )
  )

export const WizardTui = <Msg>(h: OpenTui.H<Msg>, look: Look) =>
  h.box.style({ flexDirection: "column", gap: 1, width: "100%" }).children(
    SectionTui(h, look, {
      surface: "muted",
      children: [
        h.box
          .style({
            flexDirection: "row",
            justifyContent: "space-between",
            paddingX: 1
          })
          .children(
            TextTui(h, look, {
              weight: "semibold",
              children: "◆ weft  New workspace"
            }),
            TextTui(h, look, {
              tone: "muted",
              children: `Step ${current + 1} of ${steps.length}`
            })
          )
      ]
    }),
    h.box
      .style({
        flexDirection: "row",
        gap: 2,
        alignItems: "flex-start",
        width: "100%"
      })
      .children(
        h.box
          .style({ flexDirection: "column", width: 36, flexShrink: 0 })
          .children(
            SectionTui(h, look, {
              surface: "card",
              pad: "2",
              gap: "2",
              title: "Steps",
              children: [
                h.box
                  .style({ flexDirection: "column" })
                  .children(
                    ...steps.map((name, index) => Step(h, look, name, index))
                  ),
                ProgressTui(h, look, {
                  label: "Setup",
                  value: ((current + 1) / steps.length) * 100
                })
              ]
            })
          ),
        h.box
          .style({ flexDirection: "column", flexGrow: 1, flexBasis: 0 })
          .children(
            SectionTui(h, look, {
              surface: "card",
              pad: "2",
              gap: "2",
              title: `${current + 1} · ${steps[current]}`,
              children: [
                FieldTui(h, look, {
                  label: "Workspace name",
                  value: "",
                  placeholder: "Acme Inc.",
                  focused: true,
                  invalid: true,
                  error: "Name your workspace."
                }),
                FieldTui(h, look, {
                  label: "Workspace URL",
                  value: "",
                  placeholder: "weft.app/acme",
                  description: "Leave empty to use the name."
                }),
                SelectTui(h, look, {
                  label: "Team size",
                  value: "2-10",
                  items: [
                    { value: "1", label: "Just me" },
                    { value: "2-10", label: "2 to 10" },
                    { value: "11-50", label: "11 to 50" },
                    { value: "51+", label: "More than 50" }
                  ]
                })
              ]
            })
          )
      ),
    h.box
      .style({
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      })
      .children(
        TextTui(h, look, {
          tone: "muted",
          children: "tab next field  ⏎ continue  esc back  q quit"
        }),
        h.box
          .style({ flexDirection: "row", gap: 1 })
          .children(
            ButtonTui(h, look, { label: "Back" }),
            ButtonTui(h, look, {
              tone: "primary",
              label: "Next",
              focused: true
            })
          )
      )
  )
