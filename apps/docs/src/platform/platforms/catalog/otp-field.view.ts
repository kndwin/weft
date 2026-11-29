import { OtpFieldNative } from "@weft/components/otp-field-native"
import { OtpFieldTui } from "@weft/components/otp-field-tui"
import type { PlatformEntry } from "../platforms.schema.ts"

export const Platform: PlatformEntry = {
  recipe: "otp-field",
  layout: "column",
  showcase: [
    { label: "Verification code", value: "482", focused: 3, hint: "Enter the six digits we sent you." },
    { label: "Complete", value: "482913" },
    { label: "Wrong code", value: "111111", invalid: true, hint: "That code didn't match." },
    { label: "Locked", value: "", disabled: true }
  ],
  tui: {
    component: "OtpFieldTui",
    module: "otp-field-tui",
    render: (h, look, props) => OtpFieldTui(h, look as never, props as never)
  },
  native: {
    component: "OtpFieldNative",
    module: "otp-field-native",
    render: (h, look, props) => OtpFieldNative(h, look as never, props as never)
  }
}
