import type { Choices } from "@weft/components/customize-schema"

export const scales = [90, 100, 110] as const

export const initialChoices: Choices = {
  custom: false,
  accent: null,
  gray: null,
  radius: null,
  sizing: null,
  font: null,
  mono: null,
  scale: 100
}

export const customDefaults = { accent: "#3d63dd", gray: "#8b8d98" } as const
