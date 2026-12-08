import { Match, Predicate, Record } from "effect"
import type { Label, MapMessageToLabelInput, MapTimeToLabelInput } from "./timeline.schema.ts"

const mapValueToText = ({ value }: { readonly value: unknown }) => JSON.stringify(value) ?? "undefined"

const mapMessageToRecord = ({ message }: { readonly message: unknown }): Readonly<Record<string, unknown>> =>
  Match.value(message).pipe(
    Match.when(Predicate.isObject, (value): Readonly<Record<string, unknown>> => value),
    Match.orElse(() => ({ _tag: mapValueToText({ value: message }) }))
  )

export const mapMessageToLabel = ({ message }: MapMessageToLabelInput): Label => {
  const { _tag, ...fields } = mapMessageToRecord({ message })
  const values = Record.values(fields)
  return {
    tag: Match.value(_tag).pipe(
      Match.when(Predicate.isString, (tag) => tag),
      Match.orElse(() => "args")
    ),
    payload: Match.value(values.length).pipe(
      Match.when(0, () => ""),
      Match.when(1, () => mapValueToText({ value: values[0] })),
      Match.orElse(() => mapValueToText({ value: fields }))
    )
  }
}

export const mapTimeToLabel = ({ at }: MapTimeToLabelInput) => {
  const seconds = Math.max(0, at) / 1000
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(3).padStart(6, "0")}`
}
