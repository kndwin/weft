import { Schema } from "effect"
import { PlatformsDef } from "./platforms.define.ts"
import { PlatformSchema } from "./platforms.schema.ts"

export const update = PlatformsDef.update({
  Picked: (_, { value }) => Schema.decodeUnknownSync(PlatformSchema)(value)
})
