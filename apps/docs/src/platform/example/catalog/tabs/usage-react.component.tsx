import { TabsReact } from "@weft/components/tabs-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const AccountTabs = () => {
  const [tab, setTab] = useState("profile")
  return (
    <TabsReact
      label="Account"
      value={tab}
      onValueChange={(value: string) => setTab(value)}
      tabs={[
        {
          value: "profile",
          label: "Profile",
          content: <TextReact as="p">Your name, photo and bio.</TextReact>
        },
        {
          value: "security",
          label: "Security",
          content: (
            <TextReact as="p">Passwords and two-factor sign-in.</TextReact>
          )
        },
        {
          value: "billing",
          label: "Billing",
          content: <TextReact as="p">Invoices and payment methods.</TextReact>
        },
        {
          value: "danger",
          label: "Danger zone",
          disabled: true,
          content: <TextReact as="p">Delete your account.</TextReact>
        }
      ]}
    />
  )
}
