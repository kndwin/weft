import { Predicate } from "effect"
import type { IsStyleValueInput } from "./style-value.schema.ts"

const tags: ReadonlyArray<unknown> = ["Keyword", "Length", "Opacity", "LineHeight"]

export const isStyleValue = ({ value }: IsStyleValueInput): boolean =>
  Predicate.isObject(value) && tags.includes((value as { readonly _tag?: unknown })._tag)
