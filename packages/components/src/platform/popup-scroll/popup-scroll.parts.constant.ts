import * as Kit from "@weft/design-system/kit"

const PopupScrollDescriptor = Kit.make({
  name: "PopupScroll",
  parts: {
    root: { states: {} },
    viewport: { states: {} },
    scrollbar: { states: { scrolling: "[data-scrolling]", hovering: "[data-hovering]" } },
    thumb: { states: {} }
  },
  vars: {},
  pseudo: ["hover", "focusVisible"]
})

export interface PopupScrollParts extends Kit.Type<typeof PopupScrollDescriptor> {}
export const PopupScrollParts: PopupScrollParts = PopupScrollDescriptor
