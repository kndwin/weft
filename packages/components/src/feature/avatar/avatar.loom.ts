import * as Loom from "@weft/loom/loom"
import { Avatar } from "./avatar.component.ts"

const photo =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#f6a75b"/><stop offset="1" stop-color="#c2417a"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#fff8"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#fff8"/></svg>`
  )

export const AvatarLoom = Loom.make({
  title: "Avatar",
  args: { name: "Ada Lovelace", src: photo, size: "3", shape: "circle", fallbackDelay: 0 },
  render: (h, args) => Avatar(h, args),
  scenarios: {
    "the image fails, so the initials show": [{ _tag: "ChangedImageStatus", source: { src: photo }, status: "error" }],

    "no image, initials only": { args: { name: "Grace Hopper", src: "" }, steps: [] },

    "the fallback waits before it shows": {
      args: { name: "Grace Hopper", src: "", fallbackDelay: 400 },
      steps: [{ _tag: "ElapsedFallbackDelay" }]
    }
  }
})
