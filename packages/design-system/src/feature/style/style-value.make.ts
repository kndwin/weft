import { Schema } from "effect"
import type { KeywordOf, LengthOf, PortableDecl } from "./rule.constant.ts"
import {
  type KeywordKind,
  type LengthUnit,
  type LineHeight as LineHeightValue,
  LineHeightSchema,
  type Opacity as OpacityValue,
  OpacitySchema
} from "./style-value.schema.ts"

const keyword = <K extends KeywordKind, V extends string>(kind: K, value: V): KeywordOf<K, V> => ({
  _tag: "Keyword",
  kind,
  value
})

const length = <U extends LengthUnit>(unit: U, value: number): LengthOf<U> => ({ _tag: "Length", unit, value })

const decodeOpacity = Schema.decodeUnknownSync(OpacitySchema)
const decodeLineHeight = Schema.decodeUnknownSync(LineHeightSchema)

const numberOf =
  <A>(decode: (input: unknown) => A, tag: string) =>
  (value: number): A =>
    decode({ _tag: tag, value })

export const make = <const D extends PortableDecl>(decl: D): D => decl

export const Opacity: (value: number) => OpacityValue = numberOf(decodeOpacity, "Opacity")

export const LineHeight: (value: number) => LineHeightValue = numberOf(decodeLineHeight, "LineHeight")

export const Length = {
  Zero: length("px", 0),
  Auto: length("auto", 0),
  Fill: length("percent", 100),
  Px: (value: number) => length("px", value),
  Percent: (value: number) => length("percent", value)
}

export const Display = {
  Flex: keyword("Display", "flex"),
  InlineFlex: keyword("Display", "inline-flex"),
  Block: keyword("Display", "block"),
  None: keyword("Display", "none")
}

export const FlexDirection = { Row: keyword("FlexDirection", "row"), Column: keyword("FlexDirection", "column") }

export const Align = {
  Start: keyword("Align", "flex-start"),
  Center: keyword("Align", "center"),
  End: keyword("Align", "flex-end"),
  Stretch: keyword("Align", "stretch"),
  Baseline: keyword("Align", "baseline")
}

export const Justify = {
  Start: keyword("Justify", "flex-start"),
  Center: keyword("Justify", "center"),
  End: keyword("Justify", "flex-end"),
  Between: keyword("Justify", "space-between")
}

export const Overflow = {
  Visible: keyword("Overflow", "visible"),
  Hidden: keyword("Overflow", "hidden"),
  Auto: keyword("Overflow", "auto")
}

export const TextOverflow = { Ellipsis: keyword("TextOverflow", "ellipsis"), Clip: keyword("TextOverflow", "clip") }

export const WhiteSpace = { Normal: keyword("WhiteSpace", "normal"), NoWrap: keyword("WhiteSpace", "nowrap") }

export const TextTransform = {
  None: keyword("TextTransform", "none"),
  Uppercase: keyword("TextTransform", "uppercase")
}

export const TextDecoration = {
  None: keyword("TextDecoration", "none"),
  Underline: keyword("TextDecoration", "underline")
}

export const BorderStyle = { Solid: keyword("BorderStyle", "solid"), None: keyword("BorderStyle", "none") }
