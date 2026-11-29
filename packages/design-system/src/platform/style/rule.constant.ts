import type { Ref } from "../token/token.pure.ts"
import type { Kind } from "../token/token.schema.ts"
import type { Length, LineHeight, StyleValue } from "./style.schema.ts"

export const portableProps = {
  display: "Display",
  flexDirection: "FlexDirection",
  flexWrap: "FlexWrap",
  alignItems: "Align",
  alignSelf: "Align",
  justifyContent: "Justify",
  position: "Position",
  overflow: "Overflow",
  textOverflow: "TextOverflow",
  whiteSpace: "WhiteSpace",
  textAlign: "TextAlign",
  textTransform: "TextTransform",
  textDecoration: "TextDecoration",
  fontStyle: "FontStyle",
  borderStyle: "BorderStyle",
  padding: "Length",
  paddingInline: "Length",
  paddingBlock: "Length",
  paddingTop: "Length",
  paddingRight: "Length",
  paddingBottom: "Length",
  paddingLeft: "Length",
  margin: "Length",
  marginInline: "Length",
  marginBlock: "Length",
  marginTop: "Length",
  marginRight: "Length",
  marginBottom: "Length",
  marginLeft: "Length",
  gap: "Length",
  rowGap: "Length",
  columnGap: "Length",
  width: "Length",
  height: "Length",
  minWidth: "Length",
  minHeight: "Length",
  maxWidth: "Length",
  maxHeight: "Length",
  top: "Length",
  right: "Length",
  bottom: "Length",
  left: "Length",
  inset: "Length",
  flexBasis: "Length",
  borderWidth: "Length",
  fontSize: "Length",
  lineHeight: "LineHeight",
  color: "Color",
  background: "Color",
  backgroundColor: "Color",
  borderColor: "Color",
  opacity: "Opacity",
  flexGrow: "FlexFactor",
  flexShrink: "FlexFactor",
  fontFamily: "Font",
  fontWeight: "Weight",
  transitionDuration: "Duration"
} as const

export type PortableProp = keyof typeof portableProps

type ValueOf<K> = K extends "Length"
  ? Length | Ref<"Length">
  : K extends "LineHeight"
    ? LineHeight | Ref<"Length">
    : K extends Kind
      ? Ref<K>
      : Extract<StyleValue, { readonly _tag: K }>

export type PortableDecl = { readonly [P in PortableProp]?: ValueOf<(typeof portableProps)[P]> }

export type SlotRule<State extends string> = PortableDecl & {
  readonly states?: [State] extends [never] ? never : { readonly [S in State]?: PortableDecl }
}

export type TargetDecl<Ext> = Omit<PortableDecl, keyof Ext> & Ext

export type TargetSlotRule<State extends string, Ext> = TargetDecl<Ext> & {
  readonly states?: [State] extends [never] ? never : { readonly [S in State]?: TargetDecl<Ext> }
}
