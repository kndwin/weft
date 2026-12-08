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

const getKebab = ({ name }: { readonly name: string }) =>
  name.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const getRgba = ({ hex, opacity }: { readonly hex: string; readonly opacity: number }) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

const getCssValue = ({ name, value }: { readonly name: string; readonly value: unknown }) =>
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
    .map(([name, value]) => `${getKebab({ name })}:${getCssValue({ name, value })}`)
  const offset = style["shadowOffset"] as { readonly width: number; readonly height: number } | undefined
  const shadow = Match.value(Predicate.isString(style["shadowColor"]) && offset !== undefined).pipe(
    Match.when(true, () => [
      `box-shadow:${offset?.width ?? 0}px ${offset?.height ?? 0}px ${String(style["shadowRadius"] ?? 0)}px ${getRgba({ hex: String(style["shadowColor"]), opacity: Number(style["shadowOpacity"] ?? 1) })}`
    ]),
    Match.orElse(() => [])
  )
  return [...declarations, ...shadow].join(";")
}

const isChildSpecimen = Schema.is(ChildSpecimenSchema)

const isNamedChild = ({
  value,
  renderers
}: {
  readonly value: unknown
  readonly renderers: Readonly<Record<string, RendererName>>
}): boolean => isChildSpecimen(value) && renderers[value.component] !== undefined

const hasNamedChild = ({
  value,
  renderers
}: {
  readonly value: unknown
  readonly renderers: Readonly<Record<string, RendererName>>
}): boolean => Array.isArray(value) && value.some((item) => isNamedChild({ value: item, renderers }))

const getChildRenderers = ({
  value,
  renderers
}: {
  readonly value: unknown
  readonly renderers: Readonly<Record<string, RendererName>>
}): ReadonlyArray<RendererName> =>
  Match.value(value).pipe(
    Match.when(
      (v: unknown) => isNamedChild({ value: v, renderers }),
      (child) => [
        renderers[(child as ChildSpecimen).component] as RendererName,
        ...getChildRenderers({ value: (child as ChildSpecimen).props, renderers })
      ]
    ),
    Match.when(
      (v: unknown) => Array.isArray(v),
      (items) => (items as ReadonlyArray<unknown>).flatMap((item) => getChildRenderers({ value: item, renderers }))
    ),
    Match.when(Predicate.isObject, (object) =>
      Object.values(object).flatMap((item) => getChildRenderers({ value: item, renderers }))
    ),
    Match.orElse(() => [])
  )

export const mapValueToSource = ({ value, renderers = {}, indent = "" }: MapValueToSourceInput): string =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => JSON.stringify(text)),
    Match.when(
      (v: unknown) => isNamedChild({ value: v, renderers }),
      (child) =>
        `${renderers[(child as ChildSpecimen).component]?.component ?? ""}(h, look, ${mapValueToSource({
          value: (child as ChildSpecimen).props,
          renderers,
          indent
        })})`
    ),
    Match.when(
      (v: unknown) => hasNamedChild({ value: v, renderers }),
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
    Match.when(Predicate.isObject, (object) =>
      Match.value(Object.values(object).some((entry) => hasNamedChild({ value: entry, renderers }))).pipe(
        Match.when(
          true,
          () =>
            `{\n${Object.entries(object)
              .filter(([, entry]) => entry !== undefined)
              .map(
                ([key, entry]) =>
                  `${indent}  ${key}: ${mapValueToSource({ value: entry, renderers, indent: `${indent}  ` })}`
              )
              .join(",\n")}\n${indent}}`
        ),
        Match.orElse(
          () =>
            `{ ${Object.entries(object)
              .filter(([, entry]) => entry !== undefined)
              .map(([key, entry]) => `${key}: ${mapValueToSource({ value: entry, renderers, indent })}`)
              .join(", ")} }`
        )
      )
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

const getEntries = ({ value }: { readonly value: unknown }): ReadonlyArray<readonly [string, unknown]> =>
  Match.value(value).pipe(
    Match.when(Predicate.isObject, (object) => Object.entries(object)),
    Match.orElse(() => [])
  )

const mapCallToSource = ({
  call,
  value,
  renderers,
  indent
}: {
  readonly call: string
  readonly value: unknown
  readonly renderers: Readonly<Record<string, RendererName>>
  readonly indent: string
}) => {
  const line = `${indent}${call}(h, look, ${mapValueToSource({ value, renderers, indent })}),`
  return Match.value(line.length > 80 && typeof value === "object" && value !== null && !Array.isArray(value)).pipe(
    Match.when(true, () =>
      [
        `${indent}${call}(h, look, {`,
        ...getEntries({ value })
          .filter(([, entry]) => entry !== undefined)
          .map(
            ([key, entry]) =>
              `${indent}  ${key}: ${mapValueToSource({ value: entry, renderers, indent: `${indent}  ` })},`
          ),
        `${indent}}),`
      ]
        .join("\n")
        .replace(/,\n(\s*)\}\),$/, "\n$1}),")
    ),
    Match.orElse(() => line)
  )
}

export const mapSpecimensToSource = ({
  layout,
  native,
  specimens,
  name,
  renderers: given = {},
  ...renderer
}: MapSpecimensToSourceInput): string => {
  const { component, module } = mapRendererToUiName(renderer)
  const renderers = Object.fromEntries(
    Object.entries(given).map(([key, renderer]) => [key, mapRendererToUiName(renderer)])
  )
  const host = Match.value(native).pipe(
    Match.when(true, () => ({
      import: 'import * as Native from "@effect/ui-native/Native"',
      define: "Native.component",
      root: `h.view.style({ flexDirection: "${layout}", gap: 12 })`
    })),
    Match.orElse(() => ({
      import: 'import * as OpenTui from "@effect/ui-opentui/OpenTui"',
      define: "OpenTui.component",
      root: `h.box.style({ flexDirection: "${layout}", gap: 1 })`
    }))
  )
  return [
    host.import,
    ...[{ component, module }, ...getChildRenderers({ value: specimens, renderers })]
      .filter((renderer, index, all) => all.findIndex((other) => other.component === renderer.component) === index)
      .map((renderer) => `import { ${renderer.component} } from "@/components/ui/${renderer.module}"`),
    'import { LookSchema } from "@weft/design-system/resolve-schema"',
    'import { Schema } from "effect"',
    "",
    `export default ${host.define}({`,
    `  name: "${name ?? component}",`,
    "  props: Schema.Struct({ look: LookSchema }),",
    "  model: Schema.Struct({}),",
    "  message: Schema.Never",
    "}).make({",
    "  init: () => ({}),",
    "  view: (h) => {",
    "    const { look } = h.props",
    `    return ${host.root}.children(`,
    ...specimens
      .map((specimen) => mapCallToSource({ call: component, value: specimen, renderers, indent: "      " }))
      .map((line, index, all) =>
        Match.value(index === all.length - 1).pipe(
          Match.when(true, () => line.replace(/,$/, "")),
          Match.orElse(() => line)
        )
      ),
    "    )",
    "  }",
    "})"
  ].join("\n")
}
