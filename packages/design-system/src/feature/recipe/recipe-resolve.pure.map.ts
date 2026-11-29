import { Match } from "effect"
import type { MapVarRefsToValuesInput } from "./recipe-resolve.schema.ts"

const varPattern = /var\((--[\w-]+)(?:,\s*([^)]*))?\)/g

export const mapVarRefsToValues = ({ value, vars }: MapVarRefsToValuesInput): string => {
  const next = value.replaceAll(
    varPattern,
    (_match, name: string, fallback: string | undefined) => vars[name] ?? fallback ?? ""
  )
  return Match.value(next === value).pipe(
    Match.when(true, () => next),
    Match.orElse(() => mapVarRefsToValues({ value: next, vars }))
  )
}
