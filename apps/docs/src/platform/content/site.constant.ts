export const siteUrl = "https://weft.kndwin.dev"

export const siteDescription =
  "A themeable design system for Effect UI: copy the components into your app, style them at build time, and render the same recipes on the web, in the terminal and on phones."

export const siteTitle = "weft · a themeable design system"

export const relatedSites = [
  { name: "warp", href: "https://warp.kndwin.dev" },
  { name: "will", href: "https://will.kndwin.dev" },
  { name: "reed", href: "https://reed.kndwin.dev" },
  { name: "plan", href: "https://plan.kndwin.dev" }
]

export const notFoundTitle = "Not found · weft"

export const notFoundDescription = "There's no page at this address."

export const redirects: ReadonlyArray<{ readonly from: string; readonly to: string }> = [
  { from: "/get-started", to: "/guide/get-started" },
  { from: "/theming", to: "/guide/theming" },
  { from: "/tokens", to: "/guide/tokens" },
  { from: "/llms", to: "/guide/llms" }
]
