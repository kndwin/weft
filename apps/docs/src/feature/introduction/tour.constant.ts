import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = { file: "", collapsed: [], theme: "shadcn", mode: "light", platformMenu: false }

export const tourTemplate = "login"

export const tourRecipes = ["button", "checkbox", "field", "separator"] as const

export const tourFolders = ["src", "src/components", "src/components/ui"] as const

export const tourKinds: Readonly<Record<string, string>> = {
  "": "recipe",
  ".web": "web",
  ".tui": "terminal",
  ".native": "native"
}

export const tourTitle = "One recipe, every platform"

export const tourLead =
  "The Login template, live. Each component has one recipe and a small override per platform: pick a platform and the same template renders there. Swap the theme or the mode and it follows."
