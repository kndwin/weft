import "@weft/theme-shadcn"
import { Checkbox } from "@base-ui/react/checkbox"
import { Switch } from "@base-ui/react/switch"
import { Tabs } from "@base-ui/react/tabs"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import { createElement as e, useState } from "react"
import { createRoot } from "react-dom/client"
import { CheckboxWebRecipe } from "../../../packages/components/src/feature/checkbox/checkbox.component.recipe.web.ts"
import { SwitchWebRecipe } from "../../../packages/components/src/feature/switch/switch.component.recipe.web.ts"
import { TabsWebRecipe } from "../../../packages/components/src/feature/tabs/tabs.component.recipe.web.ts"

const checkbox = getRecipeClasses({ recipe: CheckboxWebRecipe, props: {} })
const switchClasses = getRecipeClasses({ recipe: SwitchWebRecipe, props: {} })
const tabs = getRecipeClasses({ recipe: TabsWebRecipe, props: {} })

const WeftCheckbox = (props: { label: string; defaultChecked?: boolean; disabled?: boolean }) =>
  e(
    "label",
    { className: checkbox.root },
    e(
      Checkbox.Root,
      { className: checkbox.box, defaultChecked: props.defaultChecked, disabled: props.disabled },
      e(
        Checkbox.Indicator,
        { className: checkbox.indicator, keepMounted: true },
        e(
          "svg",
          {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 3,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            width: "100%",
            height: "100%"
          },
          e("path", { d: "M5 12.5l4.5 4.5L19 7.5" })
        )
      )
    ),
    props.label
  )

const WeftSwitch = (props: { label: string; defaultChecked?: boolean }) =>
  e(
    "label",
    { className: switchClasses.root },
    e(
      Switch.Root,
      { className: switchClasses.track, defaultChecked: props.defaultChecked },
      e(Switch.Thumb, { className: switchClasses.thumb })
    ),
    props.label
  )

const WeftTabs = () =>
  e(
    Tabs.Root,
    { className: tabs.root, defaultValue: "account" },
    e(
      Tabs.List,
      { className: tabs.list, "aria-label": "Settings" },
      e(Tabs.Tab, { className: tabs.tab, value: "account" }, "Account"),
      e(Tabs.Tab, { className: tabs.tab, value: "password" }, "Password"),
      e(Tabs.Tab, { className: tabs.tab, value: "billing", disabled: true }, "Billing"),
      e(Tabs.Indicator, { className: tabs.indicator })
    ),
    e(Tabs.Panel, { className: tabs.panel, value: "account" }, "Account settings"),
    e(Tabs.Panel, { className: tabs.panel, value: "password" }, "Password settings")
  )

const App = () => {
  const [count, setCount] = useState(0)
  return e(
    "div",
    { style: { display: "grid", gap: 20, maxWidth: 420 }, onClick: () => setCount((n) => n + 1) },
    e(WeftCheckbox, { label: "Read", defaultChecked: true }),
    e(WeftCheckbox, { label: "Write" }),
    e(WeftCheckbox, { label: "Admin (disabled)", disabled: true }),
    e(WeftSwitch, { label: "Notifications", defaultChecked: true }),
    e(WeftSwitch, { label: "Marketing emails" }),
    e(WeftTabs),
    e("small", { id: "clicks" }, `React state: ${count} clicks`)
  )
}

createRoot(document.getElementById("root")!).render(e(App))
