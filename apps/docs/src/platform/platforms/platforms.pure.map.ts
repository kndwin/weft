import { Match, Predicate, Schema } from "effect"
import {
  type ChildSpecimen,
  ChildSpecimenSchema,
  type MapNativeStyleToCssInput,
  type MapScreenSourceToCodeInput,
  type MapSpecimensToSourceInput,
  type MapValueToSourceInput,
  type RendererName
} from "./platforms.schema.ts"

const unitless = ["opacity", "flexGrow", "flexShrink", "zIndex", "fontWeight", "aspectRatio"]

const skipped = [
  "borderCurve",
  "elevation",
  "includeFontPadding",
  "shadowColor",
  "shadowOffset",
  "shadowOpacity",
  "shadowRadius"
]

const toKebab = (name: string) => name.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const toRgba = (hex: string, opacity: number) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

const toValue = (name: string, value: unknown) =>
  Match.value(value).pipe(
    Match.when(Predicate.isNumber, (n) =>
      Match.value(unitless.includes(name)).pipe(
        Match.when(true, () => String(n)),
        Match.orElse(() => `${n}px`)
      )
    ),
    Match.when(
      () => name === "fontFamily",
      (family) => `"${String(family)}"`
    ),
    Match.when(Array.isArray, (values) => values.join(" ")),
    Match.orElse((other) => String(other))
  )

const axes: Readonly<Record<string, ReadonlyArray<string>>> = {
  paddingVertical: ["paddingTop", "paddingBottom"],
  paddingHorizontal: ["paddingLeft", "paddingRight"],
  marginVertical: ["marginTop", "marginBottom"],
  marginHorizontal: ["marginLeft", "marginRight"]
}

export const mapNativeStyleToCss = ({ style }: MapNativeStyleToCssInput): string => {
  const declarations = Object.entries(style)
    .flatMap(([name, value]) => (axes[name] ?? [name]).map((side) => [side, value] as const))
    .filter(([name, value]) => value !== undefined && !skipped.includes(name))
    .map(([name, value]) => `${toKebab(name)}:${toValue(name, value)}`)
  const offset = style["shadowOffset"] as { readonly width: number; readonly height: number } | undefined
  const shadow = Match.value(Predicate.isString(style["shadowColor"]) && offset !== undefined).pipe(
    Match.when(true, () => [
      `box-shadow:${offset?.width ?? 0}px ${offset?.height ?? 0}px ${String(style["shadowRadius"] ?? 0)}px ${toRgba(
        String(style["shadowColor"]),
        Number(style["shadowOpacity"] ?? 1)
      )}`
    ]),
    Match.orElse(() => [])
  )
  return [...declarations, ...shadow].join(";")
}

const isChildSpecimen = Schema.is(ChildSpecimenSchema)

const isNamedChild = (value: unknown, renderers: Readonly<Record<string, RendererName>>): value is ChildSpecimen =>
  isChildSpecimen(value) && renderers[value.component] !== undefined

const hasNamedChild = (value: unknown, renderers: Readonly<Record<string, RendererName>>): boolean =>
  Array.isArray(value) && value.some((item) => isNamedChild(item, renderers))

const getChildRenderers = (
  value: unknown,
  renderers: Readonly<Record<string, RendererName>>
): ReadonlyArray<RendererName> =>
  Match.value(value).pipe(
    Match.when(
      (v: unknown) => isNamedChild(v, renderers),
      (child) => [
        renderers[(child as ChildSpecimen).component] as RendererName,
        ...getChildRenderers((child as ChildSpecimen).props, renderers)
      ]
    ),
    Match.when(
      (v: unknown) => Array.isArray(v),
      (items) => (items as ReadonlyArray<unknown>).flatMap((item) => getChildRenderers(item, renderers))
    ),
    Match.when(
      (v: unknown) => typeof v === "object" && v !== null,
      (object) => Object.values(object as Record<string, unknown>).flatMap((item) => getChildRenderers(item, renderers))
    ),
    Match.orElse(() => [])
  )

export const mapValueToSource = ({ value, renderers = {}, indent = "" }: MapValueToSourceInput): string =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => JSON.stringify(text)),
    Match.when(
      (v: unknown) => isNamedChild(v, renderers),
      (child) =>
        `${renderers[(child as ChildSpecimen).component]?.component ?? ""}(h, look, ${mapValueToSource({
          value: (child as ChildSpecimen).props,
          renderers,
          indent
        })})`
    ),
    Match.when(
      (v: unknown) => hasNamedChild(v, renderers),
      (items) =>
        `[\n${(items as ReadonlyArray<unknown>)
          .map((item) => `${indent}  ${mapValueToSource({ value: item, renderers, indent: `${indent}  ` })}`)
          .join(",\n")}\n${indent}]`
    ),
    Match.when(
      (v: unknown) => Array.isArray(v),
      (items) =>
        `[${(items as ReadonlyArray<unknown>).map((item) => mapValueToSource({ value: item, renderers, indent })).join(", ")}]`
    ),
    Match.when(
      (v: unknown) =>
        typeof v === "object" && v !== null && Object.values(v).some((entry) => hasNamedChild(entry, renderers)),
      (object) =>
        `{\n${Object.entries(object as Record<string, unknown>)
          .filter(([, entry]) => entry !== undefined)
          .map(
            ([key, entry]) =>
              `${indent}  ${key}: ${mapValueToSource({ value: entry, renderers, indent: `${indent}  ` })}`
          )
          .join(",\n")}\n${indent}}`
    ),
    Match.when(
      (v: unknown) => typeof v === "object" && v !== null,
      (object) =>
        `{ ${Object.entries(object as Record<string, unknown>)
          .filter(([, entry]) => entry !== undefined)
          .map(([key, entry]) => `${key}: ${mapValueToSource({ value: entry, renderers, indent })}`)
          .join(", ")} }`
    ),
    Match.orElse((other) => String(other))
  )

export const mapRendererToUiName = ({ component, module }: RendererName): RendererName => ({
  component: component.replace(/(?:Tui|Native)$/, ""),
  module: module.replace(/-(?:tui|native)$/, "")
})

const weftImport = /import \{ ([^}]+) \} from "@weft\/components\/[^"]+"/g

export const mapScreenSourceToCode = ({ source }: MapScreenSourceToCodeInput): string =>
  [...source.matchAll(weftImport)]
    .flatMap((match) => (match[1] ?? "").split(",").map((name) => name.trim()))
    .reduce(
      (code, name) =>
        code.replaceAll(
          new RegExp(`\\b${name}\\b`, "g"),
          mapRendererToUiName({ component: name, module: "" }).component
        ),
      source
    )
    .replaceAll(/"@weft\/components\/(?:layout\/)?([a-z-]+?)(?:-tui|-native)?"/g, '"@/components/ui/$1"')

export const mapSpecimensToSource = (input: MapSpecimensToSourceInput): string => {
  const { layout, native, specimens } = input
  const { component, module } = mapRendererToUiName(input)
  const renderers = Object.fromEntries(
    Object.entries(input.renderers ?? {}).map(([key, renderer]) => [key, mapRendererToUiName(renderer)])
  )
  return [
    ...[{ component, module }, ...getChildRenderers(specimens, renderers)]
      .filter((renderer, index, all) => all.findIndex((other) => other.component === renderer.component) === index)
      .map((renderer) => `import { ${renderer.component} } from "@/components/ui/${renderer.module}"`),
    "",
    Match.value(native).pipe(
      Match.when(true, () => `h.view.style({ flexDirection: "${layout}", gap: 12 }).children(`),
      Match.orElse(() => `h.box.style({ flexDirection: "${layout}", gap: 1 }).children(`)
    ),
    ...specimens.map(
      (specimen) => `  ${component}(h, look, ${mapValueToSource({ value: specimen, renderers, indent: "  " })}),`
    ),
    ")"
  ].join("\n")
}
