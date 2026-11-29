import { CheckboxGroupNative } from "@weft/components/checkbox-group-native"
import { CheckboxGroupTui } from "@weft/components/checkbox-group-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "checkbox-group",
  layout: "column",
  interact: { kind: "multi", parent: "parentLabel" },
  showcase: [
    {
      label: "Notifications",
      parentLabel: "All notifications",
      items: [
        { value: "email", label: "Email" },
        { value: "push", label: "Push" },
        { value: "sms", label: "SMS" }
      ],
      value: ["email", "push"],
      focused: "push"
    }
  ],
  tui: {
    component: "CheckboxGroupTui",
    module: "checkbox-group-tui",
    render: (h, look, props) => CheckboxGroupTui(h, look as never, props as never)
  },
  native: {
    component: "CheckboxGroupNative",
    module: "checkbox-group-native",
    render: (h, look, props) => CheckboxGroupNative(h, look as never, props as never)
  }
}
