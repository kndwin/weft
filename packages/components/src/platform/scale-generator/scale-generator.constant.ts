export const grayScaleNames = ["gray", "mauve", "slate", "sage", "olive", "sand"] as const

export const accentScaleNames = [
  "tomato",
  "red",
  "ruby",
  "crimson",
  "pink",
  "plum",
  "purple",
  "violet",
  "iris",
  "indigo",
  "blue",
  "cyan",
  "teal",
  "jade",
  "green",
  "grass",
  "brown",
  "orange",
  "sky",
  "mint",
  "lime",
  "yellow",
  "amber"
] as const

export const metalScaleNames = ["gold", "bronze"] as const

export const radixAccentNames = [...accentScaleNames, ...metalScaleNames] as const

export const defaultBackgrounds = { light: "#ffffff", dark: "#111111" } as const

export const lightModeEasing = [0, 2, 0, 2] as const
export const darkModeEasing = [1, 0, 1, 0] as const
