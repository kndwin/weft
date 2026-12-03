import { useKeyboard } from "@opentui/react"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { ProgressReactTui } from "@weft/components/progress-react-tui"
import { RadioGroupReactTui } from "@weft/components/radio-group-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SelectReactTui } from "@weft/components/select-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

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

const getLabel = (
  items: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  value: string
) => items.find((item) => item.value === value)?.label ?? ""

const getWorkspaceError = (name: string) =>
  (name === "" && "Name your workspace.") || undefined

const getNextLabel = (step: number) => {
  if (step === steps.length - 1) {
    return "Create"
  }
  return "Next"
}

const Step = ({
  look,
  current,
  name,
  index
}: {
  readonly look: Look
  readonly current: number
  readonly name: string
  readonly index: number
}) => {
  if (index < current) {
    return (
      <TextReactTui look={look} tone="accent">
        {`✓ ${index + 1}. ${name}`}
      </TextReactTui>
    )
  }
  if (index === current) {
    return (
      <TextReactTui look={look} weight="semibold">
        {`▸ ${index + 1}. ${name}`}
      </TextReactTui>
    )
  }
  return (
    <TextReactTui look={look} tone="muted">
      {`○ ${index + 1}. ${name}`}
    </TextReactTui>
  )
}

const Body = ({
  look,
  step,
  focus,
  form
}: {
  readonly look: Look
  readonly step: number
  readonly focus: number
  readonly form: {
    readonly fullName: string
    readonly email: string
    readonly workspaceName: string
    readonly workspaceUrl: string
    readonly teamSize: string
    readonly plan: string
  }
}) => {
  if (step === 0) {
    return (
      <>
        <FieldReactTui
          look={look}
          label="Full name"
          value={form.fullName}
          focused={focus === 0}
        />
        <FieldReactTui
          look={look}
          label="Work email"
          type="email"
          value={form.email}
          focused={focus === 1}
        />
      </>
    )
  }
  if (step === 1) {
    return (
      <>
        <FieldReactTui
          look={look}
          label="Workspace name"
          value={form.workspaceName}
          placeholder="Acme Inc."
          focused={focus === 0}
          invalid={form.workspaceName === ""}
          error={getWorkspaceError(form.workspaceName)}
        />
        <FieldReactTui
          look={look}
          label="Workspace URL"
          value={form.workspaceUrl}
          placeholder="weft.app/acme"
          description="Leave empty to use the name."
          focused={focus === 1}
        />
        <SelectReactTui
          look={look}
          label="Team size"
          value={form.teamSize}
          items={teamSizes}
          focused={focus === 2}
        />
      </>
    )
  }
  if (step === 2) {
    return (
      <RadioGroupReactTui
        look={look}
        label="Plan"
        value={form.plan}
        items={plans}
        focused={form.plan}
      />
    )
  }
  return (
    <>
      <TextReactTui look={look}>{`Owner      ${form.fullName}`}</TextReactTui>
      <TextReactTui look={look}>
        {`Workspace  ${form.workspaceName || "Untitled"}`}
      </TextReactTui>
      <TextReactTui look={look}>
        {`Team size  ${getLabel(teamSizes, form.teamSize)}`}
      </TextReactTui>
      <TextReactTui look={look}>
        {`Plan       ${getLabel(plans, form.plan)}`}
      </TextReactTui>
    </>
  )
}

export const Wizard = ({ look }: { readonly look: Look }) => {
  const form = {
    fullName: "Ada Lovelace",
    email: "ada@example.com",
    workspaceName: "",
    workspaceUrl: "",
    teamSize: "2-10",
    plan: "team"
  }
  const [step, setStep] = useState(1)
  const [focus, setFocus] = useState(0)
  useKeyboard((key) => {
    if (key.name === "tab") {
      setFocus((at) => (at + 1) % (fieldCounts[step] ?? 1))
    }
    if (key.name === "return") {
      setStep((at) => Math.min(at + 1, steps.length - 1))
      setFocus(0)
    }
    if (key.name === "escape") {
      setStep((at) => Math.max(at - 1, 0))
      setFocus(0)
    }
  })
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <SectionReactTui look={look} surface="muted">
          <HStackReactTui
            look={look}
            justify="between"
            align="stretch"
            padX="2"
          >
            <TextReactTui look={look} weight="semibold">
              {"◆ weft  New workspace"}
            </TextReactTui>
            <TextReactTui look={look} tone="muted">
              {`Step ${step + 1} of ${steps.length}`}
            </TextReactTui>
          </HStackReactTui>
        </SectionReactTui>
        <HStackReactTui look={look} gap="4" align="start">
          <StackItemReactTui look={look} size="panel">
            <SectionReactTui
              look={look}
              surface="card"
              pad="2"
              gap="2"
              title="Steps"
            >
              <VStackReactTui look={look}>
                {steps.map((name, index) => (
                  <Step
                    key={name}
                    look={look}
                    current={step}
                    name={name}
                    index={index}
                  />
                ))}
              </VStackReactTui>
              <ProgressReactTui
                look={look}
                label="Setup"
                value={((step + 1) / steps.length) * 100}
              />
            </SectionReactTui>
          </StackItemReactTui>
          <StackItemReactTui look={look} even>
            <SectionReactTui
              look={look}
              surface="card"
              pad="2"
              gap="2"
              title={`${step + 1} · ${steps[step] ?? ""}`}
            >
              <Body look={look} step={step} focus={focus} form={form} />
            </SectionReactTui>
          </StackItemReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} justify="between">
          <TextReactTui look={look} tone="muted">
            {"tab next field  ⏎ continue  esc back  ^c quit"}
          </TextReactTui>
          <HStackReactTui look={look} gap="2" align="stretch">
            <ButtonReactTui look={look} label="Back" />
            <ButtonReactTui
              look={look}
              tone="primary"
              label={getNextLabel(step)}
              focused
            />
          </HStackReactTui>
        </HStackReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
