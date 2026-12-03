import { UiSchema } from "effect/ui"
import * as Native from "@effect/ui-native/Native"
import { ButtonNative } from "@weft/components/button-native"
import { FieldNative } from "@weft/components/field-native"
import { ProgressNative } from "@weft/components/progress-native"
import { RadioGroupNative } from "@weft/components/radio-group-native"
import { SectionNative } from "@weft/components/section-native"
import { SelectNative } from "@weft/components/select-native"
import {
  HStackNative,
  StackItemNative,
  VStackNative
} from "@weft/components/stack-native"
import { TextNative } from "@weft/components/text-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const steps = ["Account", "Workspace", "Plan", "Review"]

const plans = [
  { value: "free", label: "Free" },
  { value: "team", label: "Team" },
  { value: "business", label: "Business" }
]

const teamSizes = [
  { value: "1", label: "Just me" },
  { value: "2-10", label: "2 to 10" },
  { value: "11-50", label: "11 to 50" },
  { value: "51+", label: "More than 50" }
]

const Msg = UiSchema.TaggedEnum({
  SteppedNext: {},
  SteppedBack: {},
  Cancelled: {}
})

const Model = Schema.Struct({
  step: Schema.Number,
  fullName: Schema.String,
  email: Schema.String,
  workspaceName: Schema.String,
  workspaceUrl: Schema.String,
  teamSize: Schema.String,
  plan: Schema.String
})

const Screen = Native.component({
  name: "WizardScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  step: 1,
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  workspaceName: "",
  workspaceUrl: "",
  teamSize: "2-10",
  plan: "team"
}

const Step = <Msg>(
  h: Native.H<Msg>,
  look: Look,
  current: number,
  name: string,
  index: number
) =>
  Match.value(Math.sign(index - current)).pipe(
    Match.when(-1, () =>
      TextNative(h, look, { size: "1", tone: "accent", children: `✓ ${name}` })
    ),
    Match.when(0, () =>
      TextNative(h, look, { size: "1", weight: "semibold", children: name })
    ),
    Match.orElse(() =>
      TextNative(h, look, { size: "1", tone: "muted", children: name })
    )
  )

const labelOf = (
  items: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  value: string
) => items.find((item) => item.value === value)?.label ?? ""

const Body = <Msg>(h: Native.H<Msg>, look: Look, model: typeof Model.Type) =>
  Match.value(model.step).pipe(
    Match.when(0, () => [
      FieldNative(h, look, {
        label: "Full name",
        value: model.fullName,
        focused: true
      }),
      FieldNative(h, look, {
        label: "Work email",
        type: "email",
        value: model.email
      })
    ]),
    Match.when(1, () => [
      FieldNative(h, look, {
        label: "Workspace name",
        value: model.workspaceName,
        placeholder: "Acme Inc.",
        focused: true,
        invalid: model.workspaceName === "",
        error: Match.value(model.workspaceName).pipe(
          Match.when("", () => "Name your workspace."),
          Match.orElse(() => undefined)
        )
      }),
      FieldNative(h, look, {
        label: "Workspace URL",
        value: model.workspaceUrl,
        placeholder: "weft.app/acme",
        description: "Leave empty to use the name."
      }),
      SelectNative(h, look, {
        label: "Team size",
        value: model.teamSize,
        items: teamSizes
      })
    ]),
    Match.when(2, () => [
      RadioGroupNative(h, look, {
        label: "Plan",
        value: model.plan,
        items: plans
      })
    ]),
    Match.orElse(() => [
      TextNative(h, look, { children: `Owner: ${model.fullName}` }),
      TextNative(h, look, {
        children: `Workspace: ${Match.value(model.workspaceName).pipe(
          Match.when("", () => "Untitled"),
          Match.orElse((name) => name)
        )}`
      }),
      TextNative(h, look, {
        children: `Team size: ${labelOf(teamSizes, model.teamSize)}`
      }),
      TextNative(h, look, {
        children: `Plan: ${labelOf(plans, model.plan)}`
      })
    ])
  )

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return VStackNative(h, look, {
    gap: "4",
    children: [
      HStackNative(h, look, {
        justify: "between",
        children: [
          h.view
            .on("press", () => Msg.Cancelled())
            .children(
              TextNative(h, look, { tone: "accent", children: "Cancel" })
            ),
          TextNative(h, look, {
            weight: "semibold",
            children: "New workspace"
          }),
          TextNative(h, look, {
            tone: "muted",
            children: `${model.step + 1} of ${steps.length}`
          })
        ]
      }),
      VStackNative(h, look, {
        gap: "2",
        children: [
          ProgressNative(h, look, {
            label: steps[model.step] ?? "",
            value: ((model.step + 1) / steps.length) * 100
          }),
          HStackNative(h, look, {
            justify: "between",
            align: "stretch",
            children: steps.map((name, index) =>
              Step(h, look, model.step, name, index)
            )
          })
        ]
      }),
      SectionNative(h, look, {
        surface: "card",
        pad: "4",
        gap: "4",
        children: Body(h, look, model)
      }),
      HStackNative(h, look, {
        gap: "3",
        align: "stretch",
        children: [
          StackItemNative(h, look, {
            even: true,
            children: [
              ButtonNative(h, look, {
                label: "Back",
                onPress: Msg.SteppedBack()
              })
            ]
          }),
          StackItemNative(h, look, {
            even: true,
            children: [
              ButtonNative(h, look, {
                tone: "primary",
                label: Match.value(model.step === steps.length - 1).pipe(
                  Match.when(true, () => "Create"),
                  Match.orElse(() => "Next")
                ),
                onPress: Msg.SteppedNext()
              })
            ]
          })
        ]
      })
    ]
  })
})

export default Screen.make({
  init: () => initial,
  update: {
    SteppedNext: ($) =>
      $.evolve({ step: (step) => Math.min(step + 1, steps.length - 1) }),
    SteppedBack: ($) => $.evolve({ step: (step) => Math.max(step - 1, 0) }),
    Cancelled: ($) => $.evolve({ step: 0 })
  },
  view
})
