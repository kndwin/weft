import type { TourModel } from "./tour.schema.ts"

export const initialTour: TourModel = { recipe: "button", theme: "shadcn", mode: "light" }

export const tourTemplate = "login"

export const tourRecipes = [
  { value: "button", label: "Button" },
  { value: "field", label: "Field" },
  { value: "checkbox", label: "Checkbox" },
  { value: "separator", label: "Separator" }
] as const

export const tourTitle = "One recipe, every platform"

export const tourLead =
  "The Login template, live on the web, on a phone and in a terminal. Each component has one recipe and a small override per platform. Swap the theme or the mode and all three follow."
