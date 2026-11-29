import { Data } from "effect"

export class UnknownStateError extends Data.TaggedError("UnknownStateError")<{ readonly state: string }> {
  override get message() {
    return `Unknown state "${this.state}"`
  }
}

export const make = (state: string) => new UnknownStateError({ state })
