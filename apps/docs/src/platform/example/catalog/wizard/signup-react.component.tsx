import { ButtonReact } from "@weft/components/button-react"
import { CheckboxReact } from "@weft/components/checkbox-react"
import { FieldReact } from "@weft/components/field-react"
import { GridReact } from "@weft/components/grid-react"
import { ProgressReact } from "@weft/components/progress-react"
import { RadioGroupReact } from "@weft/components/radio-group-react"
import { SectionReact } from "@weft/components/section-react"
import { SelectReact } from "@weft/components/select-react"
import { SeparatorReact } from "@weft/components/separator-react"
import { HStackReact, VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Workspace setup"
export const order = 1

const steps = ["Account", "Workspace", "Plan", "Review"]

const sizes = [
  { value: "1", label: "Just me" },
  { value: "2-10", label: "2 to 10" },
  { value: "11-50", label: "11 to 50" },
  { value: "51+", label: "More than 50" }
]

const plans = [
  { value: "free", label: "Free: up to 3 people" },
  { value: "team", label: "Team: $8 per person, per month" },
  { value: "business", label: "Business: $16 per person, with SSO" }
]

type Errors = Partial<
  Record<"email" | "password" | "workspace" | "terms", string | undefined>
>

const initial: {
  step: number
  email: string
  password: string
  workspace: string
  url: string
  size: string | null
  plan: string
  terms: boolean
  attempted: boolean
  done: boolean
} = {
  step: 0,
  email: "",
  password: "",
  workspace: "",
  url: "",
  size: "2-10",
  plan: "team",
  terms: false,
  attempted: false,
  done: false
}

type Form = typeof initial

const errorsByStep: Record<number, (form: Form) => Errors> = {
  0: (form) => ({
    email: (!form.email.includes("@") && "Enter a valid email.") || undefined,
    password:
      (form.password.length < 8 && "Use at least 8 characters.") || undefined
  }),
  1: (form) => ({
    workspace:
      (form.workspace.trim() === "" && "Name your workspace.") || undefined
  }),
  3: (form) => ({
    terms: (!form.terms && "Accept the terms to finish.") || undefined
  })
}

const getErrors = (form: Form): Errors => errorsByStep[form.step]?.(form) ?? {}

const ReviewRow = ({ label, value }: { label: string; value: string }) => (
  <HStackReact justify="between" gap="3">
    <TextReact size="2" tone="muted">
      {label}
    </TextReact>
    <TextReact size="2" weight="medium">
      {value}
    </TextReact>
  </HStackReact>
)

export const WizardSignup = () => {
  const [form, setForm] = useState(initial)
  const update = (patch: Partial<Form>) => setForm({ ...form, ...patch })
  const errors = (form.attempted && getErrors(form)) || {}
  const last = form.step === steps.length - 1
  const next = () => {
    if (Object.values(getErrors(form)).some(Boolean)) {
      update({ attempted: true })
      return
    }
    if (last) {
      update({ done: true })
      return
    }
    update({ step: form.step + 1, attempted: false })
  }
  if (form.done) {
    return (
      <SectionReact
        as="div"
        surface="card"
        pad="6"
        gap="6"
        style={{ width: "100%", maxWidth: "32rem" }}
      >
        <VStackReact gap="2">
          <TextReact as="h2" size="5" weight="semibold">
            {form.workspace} is ready
          </TextReact>
          <TextReact as="p" size="2" tone="muted">
            We sent a confirmation to {form.email}.
          </TextReact>
        </VStackReact>
        <HStackReact justify="end">
          <ButtonReact onClick={() => setForm(initial)}>Start over</ButtonReact>
        </HStackReact>
      </SectionReact>
    )
  }
  return (
    <SectionReact
      as="div"
      surface="card"
      pad="6"
      gap="6"
      style={{ width: "100%", maxWidth: "32rem" }}
    >
      <VStackReact gap="3">
        <TextReact size="1" tone="muted">
          Step {form.step + 1} of {steps.length}
        </TextReact>
        <TextReact as="h2" size="5" weight="semibold">
          {steps[form.step]}
        </TextReact>
        <ProgressReact
          label="Setup progress"
          value={((form.step + 1) / steps.length) * 100}
        />
        <GridReact
          as="ol"
          columns="4"
          gap="2"
          style={{ margin: 0, padding: 0, listStyle: "none" }}
        >
          {steps.map((name, index) => (
            <TextReact
              key={name}
              as="li"
              size="1"
              weight={(index === form.step && "semibold") || "regular"}
              tone={(index <= form.step && "default") || "muted"}
              aria-current={(index === form.step && "step") || undefined}
            >
              {index + 1}. {name}
            </TextReact>
          ))}
        </GridReact>
      </VStackReact>
      <VStackReact gap="4">
        {form.step === 0 && (
          <>
            <FieldReact
              label="Work email"
              type="email"
              value={form.email}
              invalid={errors.email !== undefined}
              error={errors.email}
              onValueChange={(email) => update({ email })}
            />
            <FieldReact
              label="Password"
              type="password"
              description="At least 8 characters."
              value={form.password}
              invalid={errors.password !== undefined}
              error={errors.password}
              onValueChange={(password) => update({ password })}
            />
          </>
        )}
        {form.step === 1 && (
          <>
            <FieldReact
              label="Workspace name"
              value={form.workspace}
              invalid={errors.workspace !== undefined}
              error={errors.workspace}
              onValueChange={(workspace) => update({ workspace })}
            />
            <FieldReact
              label="Workspace URL"
              type="text"
              description="Leave empty to use the name."
              value={form.url}
              onValueChange={(url) => update({ url })}
            />
            <SelectReact
              label="Team size"
              items={sizes}
              value={form.size}
              onValueChange={(size) => update({ size })}
            />
          </>
        )}
        {form.step === 2 && (
          <RadioGroupReact
            label="Plan"
            items={plans}
            value={form.plan}
            onValueChange={(plan) => update({ plan: plan ?? form.plan })}
          />
        )}
        {form.step === 3 && (
          <>
            <ReviewRow label="Email" value={form.email} />
            <ReviewRow label="Workspace" value={form.workspace} />
            <ReviewRow label="Team size" value={form.size ?? "Not set"} />
            <ReviewRow
              label="Plan"
              value={
                plans
                  .find((plan) => plan.value === form.plan)
                  ?.label.split(":")[0] ?? form.plan
              }
            />
            <SeparatorReact />
            <CheckboxReact
              label="I accept the terms of service"
              checked={form.terms}
              onCheckedChange={(terms) => update({ terms })}
            />
            {errors.terms && (
              <TextReact as="p" size="2" tone="danger" role="alert">
                {errors.terms}
              </TextReact>
            )}
          </>
        )}
      </VStackReact>
      <HStackReact justify="between" gap="2">
        <ButtonReact
          disabled={form.step === 0}
          onClick={() =>
            update({ step: Math.max(0, form.step - 1), attempted: false })
          }
        >
          Back
        </ButtonReact>
        <ButtonReact tone="primary" onClick={next}>
          {(last && "Create workspace") || "Next"}
        </ButtonReact>
      </HStackReact>
    </SectionReact>
  )
}
