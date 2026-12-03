import type { PortableDecl } from "./rule.constant.ts"
import {
  AlignSchema,
  AutoSchema,
  BorderStyleSchema,
  DisplaySchema,
  FlexDirectionSchema,
  FlexFactorSchema,
  FlexWrapSchema,
  FontStyleSchema,
  JustifySchema,
  LineHeightSchema,
  NoLimitSchema,
  OpacitySchema,
  OverflowSchema,
  PercentSchema,
  PositionSchema,
  PxSchema,
  TextAlignSchema,
  TextDecorationSchema,
  TextOverflowSchema,
  TextTransformSchema,
  WhiteSpaceSchema
} from "./style.schema.ts"

export const make = <const D extends PortableDecl>(decl: D): D => decl

export const Opacity = OpacitySchema.make

export const LineHeight = LineHeightSchema.make

export const FlexFactor = FlexFactorSchema.make

export const Length = {
  Zero: PxSchema.make({ value: 0 }),
  Auto: AutoSchema.make({}),
  Fill: PercentSchema.make({ value: 100 }),
  NoLimit: NoLimitSchema.make({}),
  Px: PxSchema.make,
  Percent: PercentSchema.make
}

export const Display = {
  Flex: DisplaySchema.make({ value: "flex" }),
  InlineFlex: DisplaySchema.make({ value: "inline-flex" }),
  Block: DisplaySchema.make({ value: "block" }),
  None: DisplaySchema.make({ value: "none" })
}

export const FlexDirection = {
  Row: FlexDirectionSchema.make({ value: "row" }),
  Column: FlexDirectionSchema.make({ value: "column" }),
  RowReverse: FlexDirectionSchema.make({ value: "row-reverse" }),
  ColumnReverse: FlexDirectionSchema.make({ value: "column-reverse" })
}

export const FlexWrap = {
  Wrap: FlexWrapSchema.make({ value: "wrap" }),
  NoWrap: FlexWrapSchema.make({ value: "nowrap" })
}

export const Align = {
  Start: AlignSchema.make({ value: "flex-start" }),
  Center: AlignSchema.make({ value: "center" }),
  End: AlignSchema.make({ value: "flex-end" }),
  Stretch: AlignSchema.make({ value: "stretch" }),
  Baseline: AlignSchema.make({ value: "baseline" })
}

export const Justify = {
  Start: JustifySchema.make({ value: "flex-start" }),
  Center: JustifySchema.make({ value: "center" }),
  End: JustifySchema.make({ value: "flex-end" }),
  Between: JustifySchema.make({ value: "space-between" }),
  Around: JustifySchema.make({ value: "space-around" })
}

export const Position = {
  Relative: PositionSchema.make({ value: "relative" }),
  Absolute: PositionSchema.make({ value: "absolute" })
}

export const Overflow = {
  Visible: OverflowSchema.make({ value: "visible" }),
  Hidden: OverflowSchema.make({ value: "hidden" }),
  Auto: OverflowSchema.make({ value: "auto" })
}

export const TextOverflow = {
  Ellipsis: TextOverflowSchema.make({ value: "ellipsis" }),
  Clip: TextOverflowSchema.make({ value: "clip" })
}

export const WhiteSpace = {
  Normal: WhiteSpaceSchema.make({ value: "normal" }),
  NoWrap: WhiteSpaceSchema.make({ value: "nowrap" }),
  Pre: WhiteSpaceSchema.make({ value: "pre" }),
  PreWrap: WhiteSpaceSchema.make({ value: "pre-wrap" })
}

export const TextAlign = {
  Left: TextAlignSchema.make({ value: "left" }),
  Center: TextAlignSchema.make({ value: "center" }),
  Right: TextAlignSchema.make({ value: "right" })
}

export const TextTransform = {
  None: TextTransformSchema.make({ value: "none" }),
  Uppercase: TextTransformSchema.make({ value: "uppercase" })
}

export const TextDecoration = {
  None: TextDecorationSchema.make({ value: "none" }),
  Underline: TextDecorationSchema.make({ value: "underline" }),
  LineThrough: TextDecorationSchema.make({ value: "line-through" })
}

export const FontStyle = {
  Normal: FontStyleSchema.make({ value: "normal" }),
  Italic: FontStyleSchema.make({ value: "italic" })
}

export const BorderStyle = {
  Solid: BorderStyleSchema.make({ value: "solid" }),
  Dashed: BorderStyleSchema.make({ value: "dashed" }),
  None: BorderStyleSchema.make({ value: "none" })
}
