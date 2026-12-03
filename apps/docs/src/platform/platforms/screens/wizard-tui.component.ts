import { UiSchema } from "effect/ui"
import * as OpenTui from "@effect/ui-opentui/OpenTui"
import * as OpenTuiSubscription from "@effect/ui-opentui/OpenTuiSubscription"
import { ButtonTui } from "@weft/components/button-tui"
import { FieldTui } from "@weft/components/field-tui"
import { ProgressTui } from "@weft/components/progress-tui"
import { RadioGroupTui } from "@weft/components/radio-group-tui"
import { SectionTui } from "@weft/components/section-tui"
import { SelectTui } from "@weft/components/select-tui"
import { HStackTui, StackItemTui, VStackTui } from "@weft/components/stack-tui"
import { TextTui } from "@weft/components/text-tui"
import type { Look } from "@weft/design-system/resolve-schema"
import { LookSchema } from "@weft/design-system/resolve-schema"
import { Match, Schema } from "effect"

const steps = ["Account", "Workspace", "Plan", "Review"]

const fieldCounts = [2, 3, 1, 1]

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
  FocusedNext: {},
  SteppedNext: {},
  SteppedBack: {}
})

const Model = Schema.Struct({
  step: Schema.Number,
  focus: Schema.Number,
  fullName: Schema.String,
  email: Schema.String,
  workspaceName: Schema.String,
  workspaceUrl: Schema.String,
  teamSize: Schema.String,
  plan: Schema.String
})

const Screen = OpenTui.component({
  name: "WizardScreen",
  props: Schema.Struct({ look: LookSchema }),
  model: Model,
  message: Msg
})

export const initial: typeof Model.Type = {
  step: 1,
  focus: 0,
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  workspaceName: "",
  workspaceUrl: "",
  teamSize: "2-10",
  plan: "team"
}

const Step = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  current: number,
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

const labelOf = (
  items: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  value: string
) => items.find((item) => item.value === value)?.label ?? ""

const Body = <Msg>(h: OpenTui.H<Msg>, look: Look, model: typeof Model.Type) =>
  Match.value(model.step).pipe(
    Match.when(0, () => [
      FieldTui(h, look, {
        label: "Full name",
        value: model.fullName,
        focused: model.focus === 0
      }),
      FieldTui(h, look, {
        label: "Work email",
        type: "email",
        value: model.email,
        focused: model.focus === 1
      })
    ]),
    Match.when(1, () => [
      FieldTui(h, look, {
        label: "Workspace name",
        value: model.workspaceName,
        placeholder: "Acme Inc.",
        focused: model.focus === 0,
        invalid: model.workspaceName === "",
        error: Match.value(model.workspaceName).pipe(
          Match.when("", () => "Name your workspace."),
          Match.orElse(() => undefined)
        )
      }),
      FieldTui(h, look, {
        label: "Workspace URL",
        value: model.workspaceUrl,
        placeholder: "weft.app/acme",
        description: "Leave empty to use the name.",
        focused: model.focus === 1
      }),
      SelectTui(h, look, {
        label: "Team size",
        value: model.teamSize,
        items: teamSizes,
        focused: model.focus === 2
      })
    ]),
    Match.when(2, () => [
      RadioGroupTui(h, look, {
        label: "Plan",
        value: model.plan,
        items: plans,
        focused: model.plan
      })
    ]),
    Match.orElse(() => [
      TextTui(h, look, { children: `Owner      ${model.fullName}` }),
      TextTui(h, look, {
        children: `Workspace  ${Match.value(model.workspaceName).pipe(
          Match.when("", () => "Untitled"),
          Match.orElse((name) => name)
        )}`
      }),
      TextTui(h, look, {
        children: `Team size  ${labelOf(teamSizes, model.teamSize)}`
      }),
      TextTui(h, look, {
        children: `Plan       ${labelOf(plans, model.plan)}`
      })
    ])
  )

export const view = Screen.view((h, model) => {
  const { look } = h.props
  return StackItemTui(h, look, {
    fill: true,
    children: [
      VStackTui(h, look, {
        gap: "2",
        children: [
          SectionTui(h, look, {
            surface: "muted",
            children: [
              HStackTui(h, look, {
                justify: "between",
                align: "stretch",
                padX: "2",
                children: [
                  TextTui(h, look, {
                    weight: "semibold",
                    children: "◆ weft  New workspace"
                  }),
                  TextTui(h, look, {
                    tone: "muted",
                    children: `Step ${model.step + 1} of ${steps.length}`
                  })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            gap: "4",
            align: "start",
            children: [
              StackItemTui(h, look, {
                size: "panel",
                children: [
                  SectionTui(h, look, {
                    surface: "card",
                    pad: "2",
                    gap: "2",
                    title: "Steps",
                    children: [
                      VStackTui(h, look, {
                        children: steps.map((name, index) =>
                          Step(h, look, model.step, name, index)
                        )
                      }),
                      ProgressTui(h, look, {
                        label: "Setup",
                        value: ((model.step + 1) / steps.length) * 100
                      })
                    ]
                  })
                ]
              }),
              StackItemTui(h, look, {
                even: true,
                children: [
                  SectionTui(h, look, {
                    surface: "card",
                    pad: "2",
                    gap: "2",
                    title: `${model.step + 1} · ${steps[model.step]}`,
                    children: Body(h, look, model)
                  })
                ]
              })
            ]
          }),
          HStackTui(h, look, {
            justify: "between",
            children: [
              TextTui(h, look, {
                tone: "muted",
                children: "tab next field  ⏎ continue  esc back  ^c quit"
              }),
              HStackTui(h, look, {
                gap: "2",
                align: "stretch",
                children: [
                  ButtonTui(h, look, { label: "Back" }),
                  ButtonTui(h, look, {
                    tone: "primary",
                    label: Match.value(model.step === steps.length - 1).pipe(
                      Match.when(true, () => "Create"),
                      Match.orElse(() => "Next")
                    ),
                    focused: true
                  })
                ]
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
    FocusedNext: ($) =>
      $.evolve({
        focus: (focus) => (focus + 1) % (fieldCounts[$.model.step] ?? 1)
      }),
    SteppedNext: ($) =>
      $.evolve({
        step: (step) => Math.min(step + 1, steps.length - 1),
        focus: 0
      }),
    SteppedBack: ($) =>
      $.evolve({ step: (step) => Math.max(step - 1, 0), focus: 0 })
  },
  subscriptions: () => [
    OpenTuiSubscription.shortcuts([
      { key: "tab", message: Msg.FocusedNext() },
      { key: "return", message: Msg.SteppedNext() },
      { key: "escape", message: Msg.SteppedBack() }
    ])
  ],
  view
})
