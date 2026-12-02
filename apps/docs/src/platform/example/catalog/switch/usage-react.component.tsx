import { SwitchReact } from "@weft/components/switch-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const SettingsPanel = () => {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  return (
    <VStackReact gap="3">
      <SwitchReact
        label="Email notifications"
        checked={notifications}
        onCheckedChange={setNotifications}
      />
      <SwitchReact
        label="Dark mode"
        checked={darkMode}
        onCheckedChange={setDarkMode}
      />
      <SwitchReact label="Beta features" disabled />
    </VStackReact>
  )
}
