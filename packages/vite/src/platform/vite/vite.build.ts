import { makePlugin as makeStylePlugin } from "@weft/engine-html-css/vite"
import { makePlugin as makeLoomPlugin } from "@weft/loom/vite"
import type { PluginOption } from "vite"

export const makePlugin = (options: { readonly config?: string; readonly route?: string } = {}): PluginOption => [
  makeStylePlugin({ include: /\.(component\.recipe(\.[a-z]+)?|theme)\.ts$/, adapter: "@weft/engine-html-css/adapter" }),
  makeLoomPlugin(options)
]
