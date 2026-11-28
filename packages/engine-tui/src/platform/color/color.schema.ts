import { Schema } from "effect"

export const MapCssColorToHexInputSchema = Schema.Struct({ color: Schema.String })
export type MapCssColorToHexInput = typeof MapCssColorToHexInputSchema.Type
