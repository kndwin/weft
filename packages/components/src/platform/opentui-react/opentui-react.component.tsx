import type { BoxProps, TextProps } from "@opentui/react"
import { createElement } from "react"

type WithUnsetStyle<Props extends { readonly style?: object | undefined }> = Omit<Props, "style"> & {
  readonly style?: {
    readonly [Key in keyof NonNullable<Props["style"]>]?: NonNullable<Props["style"]>[Key] | undefined
  }
}

export const TuiBox = ({ style, ...props }: WithUnsetStyle<BoxProps>) => createElement("box", { ...props, style })

export const TuiText = ({ style, ...props }: WithUnsetStyle<TextProps>) => createElement("text", { ...props, style })
