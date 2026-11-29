import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    value: "profile",
    tabs: [
      {
        value: "profile",
        label: "Profile",
        content: "Your name, photo and bio."
      },
      {
        value: "security",
        label: "Security",
        content: "Passwords and two-factor sign-in."
      },
      {
        value: "billing",
        label: "Billing",
        content: "Invoices and payment methods."
      },
      { value: "danger", label: "Danger zone", disabled: true }
    ]
  }
]
