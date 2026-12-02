import { ButtonReactNative } from "@weft/components/button-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { ProgressReactNative } from "@weft/components/progress-react-native"
import { RadioGroupReactNative } from "@weft/components/radio-group-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SelectReactNative } from "@weft/components/select-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { useState } from "react"
import { Pressable, View } from "react-native"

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
      <TextReactNative look={look} size="1" tone="accent">
        {`✓ ${name}`}
      </TextReactNative>
    )
  }
  if (index === current) {
    return (
      <TextReactNative look={look} size="1" weight="semibold">
        {name}
      </TextReactNative>
    )
  }
  return (
    <TextReactNative look={look} size="1" tone="muted">
      {name}
    </TextReactNative>
  )
}

type Form = {
  readonly fullName: string
  readonly email: string
  readonly workspaceName: string
  readonly workspaceUrl: string
  readonly teamSize: string
  readonly plan: string
}

const Body = ({
  look,
  step,
  form
}: {
  readonly look: Look
  readonly step: number
  readonly form: Form
}) => {
  if (step === 0) {
    return (
      <>
        <FieldReactNative
          look={look}
          label="Full name"
          value={form.fullName}
          focused
        />
        <FieldReactNative
          look={look}
          label="Work email"
          type="email"
          value={form.email}
        />
      </>
    )
  }
  if (step === 1) {
    return (
      <>
        <FieldReactNative
          look={look}
          label="Workspace name"
          value={form.workspaceName}
          placeholder="Acme Inc."
          focused
          invalid={form.workspaceName === ""}
          error={getWorkspaceError(form.workspaceName)}
        />
        <FieldReactNative
          look={look}
          label="Workspace URL"
          value={form.workspaceUrl}
          placeholder="weft.app/acme"
          description="Leave empty to use the name."
        />
        <SelectReactNative
          look={look}
          label="Team size"
          value={form.teamSize}
          items={teamSizes}
        />
      </>
    )
  }
  if (step === 2) {
    return (
      <RadioGroupReactNative
        look={look}
        label="Plan"
        value={form.plan}
        items={plans}
      />
    )
  }
  return (
    <>
      <TextReactNative look={look}>{`Owner: ${form.fullName}`}</TextReactNative>
      <TextReactNative look={look}>
        {`Workspace: ${form.workspaceName || "Untitled"}`}
      </TextReactNative>
      <TextReactNative look={look}>
        {`Team size: ${getLabel(teamSizes, form.teamSize)}`}
      </TextReactNative>
      <TextReactNative look={look}>
        {`Plan: ${getLabel(plans, form.plan)}`}
      </TextReactNative>
    </>
  )
}

export const Wizard = ({ look }: { readonly look: Look }) => {
  const form: Form = {
    fullName: "Ada Lovelace",
    email: "ada@example.com",
    workspaceName: "",
    workspaceUrl: "",
    teamSize: "2-10",
    plan: "team"
  }
  const [step, setStep] = useState(1)
  return (
    <View style={{ flexDirection: "column", gap: 20 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Pressable onPress={() => setStep(0)}>
          <TextReactNative look={look} tone="accent">
            Cancel
          </TextReactNative>
        </Pressable>
        <TextReactNative look={look} weight="semibold">
          New workspace
        </TextReactNative>
        <TextReactNative look={look} tone="muted">
          {`${step + 1} of ${steps.length}`}
        </TextReactNative>
      </View>
      <View style={{ flexDirection: "column", gap: 8 }}>
        <ProgressReactNative
          look={look}
          label={steps[step] ?? ""}
          value={((step + 1) / steps.length) * 100}
        />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {steps.map((name, index) => (
            <Step
              key={name}
              look={look}
              current={step}
              name={name}
              index={index}
            />
          ))}
        </View>
      </View>
      <SectionReactNative look={look} surface="card" pad="4" gap="4">
        <Body look={look} step={step} form={form} />
      </SectionReactNative>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <ButtonReactNative
            look={look}
            label="Back"
            onPress={() => setStep((at) => Math.max(at - 1, 0))}
          />
        </View>
        <View style={{ flex: 1 }}>
          <ButtonReactNative
            look={look}
            tone="primary"
            label={getNextLabel(step)}
            onPress={() => setStep((at) => Math.min(at + 1, steps.length - 1))}
          />
        </View>
      </View>
    </View>
  )
}
