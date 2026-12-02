import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = { recipe: "button", theme: "shadcn", mode: "light", platformMenu: false }

export const tourTemplate = "login"

export const tourRecipes = [
  { value: "button", label: "Button" },
  { value: "field", label: "Field" },
  { value: "checkbox", label: "Checkbox" },
  { value: "separator", label: "Separator" }
] as const

export const tourTitle = "One recipe, every platform"

export const tourLead =
  "The Login template, live. Each component has one recipe and a small override per platform: pick a platform and the same template renders there. Swap the theme or the mode and it follows."
