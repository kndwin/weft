import * as Kit from "@weft/design-system/kit"

const DeviceFrameDescriptor = Kit.make({
  name: "DeviceFrame",
  parts: {
    root: { states: {} },
    frame: { states: {} },
    chrome: { states: {} },
    dot: { states: {} },
    address: { states: {} },
    notch: { states: {} },
    status: { states: {} },
    screen: { states: {} },
    bar: { states: {} },
    caption: { states: {} }
  },
  vars: {},
  pseudo: ["hover", "focusVisible"]
})

export interface DeviceFrameParts extends Kit.Type<typeof DeviceFrameDescriptor> {}
export const DeviceFrameParts: DeviceFrameParts = DeviceFrameDescriptor
