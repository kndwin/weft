import type * as UiNative from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { ProgressNative } from "@weft/components/progress-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/ResolveSchema"
import { Match } from "effect"

const steps = ["Account", "Workspace", "Plan", "Review"]
const current = 1

const Step = <Msg>(h: UiNative.H<Msg>, look: Look, name: string, index: number) =>
  Match.value(Math.sign(index - current)).pipe(
    Match.when(-1, () => TextNative(h, look, { size: "1", tone: "accent", children: `✓ ${name}` })),
    Match.when(0, () => TextNative(h, look, { size: "1", weight: "semibold", children: name })),
    Match.orElse(() => TextNative(h, look, { size: "1", tone: "muted", children: name }))
  )

export const WizardNative = <Msg>(h: UiNative.H<Msg>, look: Look) =>
  h.view.style({ flexDirection: "column", gap: 20 }).children(
    h.view
      .style({ flexDirection: "row", justifyContent: "space-between", alignItems: "center" })
      .children(
        TextNative(h, look, { tone: "accent", children: "Cancel" }),
        TextNative(h, look, { weight: "semibold", children: "New workspace" }),
        TextNative(h, look, { tone: "muted", children: `${current + 1} of ${steps.length}` })
      ),
    h.view
      .style({ flexDirection: "column", gap: 8 })
      .children(
        ProgressNative(h, look, { label: steps[current] ?? "", value: ((current + 1) / steps.length) * 100 }),
        h.view
          .style({ flexDirection: "row", justifyContent: "space-between" })
          .children(...steps.map((name, index) => Step(h, look, name, index)))
      ),
    SectionNative(h, look, {
      surface: "card",
      pad: "4",
      gap: "4",
      children: [
        FieldNative(h, look, {
          label: "Workspace name",
          value: "",
          placeholder: "Acme Inc.",
          focused: true,
          invalid: true,
          error: "Name your workspace."
        }),
        FieldNative(h, look, {
          label: "Workspace URL",
          value: "",
          placeholder: "weft.app/acme",
          description: "Leave empty to use the name."
        }),
        h.view.style({ flexDirection: "column", gap: 8 }).children(
          TextNative(h, look, { weight: "semibold", children: "Team size" }),
          SelectNative(h, look, {
            label: "Team size",
            value: "2-10",
            items: [
              { value: "1", label: "Just me" },
              { value: "2-10", label: "2 to 10" },
              { value: "11-50", label: "11 to 50" },
              { value: "51+", label: "More than 50" }
            ]
          })
        )
      ]
    }),
    h.view
      .style({ flexDirection: "row", gap: 12 })
      .children(
        h.view.style({ flex: 1 }).children(ButtonNative(h, look, { label: "Back" })),
        h.view.style({ flex: 1 }).children(ButtonNative(h, look, { tone: "primary", label: "Next" }))
      )
  )
