import { Schema } from "effect"

export const DeviceSchema = Schema.Literals(["browser", "terminal", "ios", "android"])
export type Device = typeof DeviceSchema.Type
