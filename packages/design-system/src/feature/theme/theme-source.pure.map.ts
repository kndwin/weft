import { Array, Match, Option, Record, Schema } from "effect"
import { GroupTypeId } from "../../platform/token/token.constant.ts"
import type { AnyGroup } from "../../platform/token/token.pure.ts"
import { mapTokenKeyToCssVarName } from "../../platform/token/token.pure.map.ts"
import type { MapVarsToThemeSourceInput } from "./theme.schema.ts"

type Vars = Readonly<Record<string, string>>

const getKeySource = ({ key }: { readonly key: string }) =>
  Match.value(/^([A-Za-z_$][\w$]*|\d+)$/.test(key)).pipe(
    Match.when(true, () => key),
    Match.orElse(() => JSON.stringify(key))
  )

const getVarNames = ({ group }: { readonly group: AnyGroup }) =>
  Array.map(
    group[GroupTypeId].keys,
    (key) => [String(key), mapTokenKeyToCssVarName({ prefix: group[GroupTypeId].prefix, key })] as const
  )

const isList = ({ value }: { readonly value: unknown }): boolean => Array.isArray(value)

const getJsonSource = ({ value }: { readonly value: unknown }): string =>
  Match.value(value).pipe(
    Match.when(
      (candidate: unknown): candidate is ReadonlyArray<unknown> => isList({ value: candidate }),
      (items) => `[${items.map((item) => getJsonSource({ value: item })).join(", ")}]`
    ),
    Match.orElse(() => JSON.stringify(value))
  )

const getValueSource = ({ group, css }: { readonly group: AnyGroup; readonly css: string }) =>
  getJsonSource({
    value: Option.getOrElse(Schema.encodeUnknownOption(group[GroupTypeId].value)(css), (): unknown => css)
  })

const getGroupSource = ({
  name,
  group,
  vars,
  indent
}: {
  readonly name: string
  readonly group: AnyGroup
  readonly vars: Vars
  readonly indent: string
}) =>
  [
    `${indent}Layer.succeed(Tokens.${name}, {`,
    Array.map(
      getVarNames({ group }),
      ([key, varName]) => `${indent}  ${getKeySource({ key })}: ${getValueSource({ group, css: vars[varName] ?? "" })}`
    ).join(",\n"),
    `${indent}})`
  ].join("\n")

const getLayerSource = ({
  groups,
  vars,
  indent
}: {
  readonly groups: ReadonlyArray<readonly [string, AnyGroup]>
  readonly vars: Vars
  readonly indent: string
}) =>
  [
    "Layer.mergeAll(",
    Array.map(groups, ([name, group]) => getGroupSource({ name, group, vars, indent: `${indent}  ` })).join(",\n"),
    `${indent})`
  ].join("\n")

const isChanged = ({ group, base, vars }: { readonly group: AnyGroup; readonly base: Vars; readonly vars: Vars }) =>
  Array.some(getVarNames({ group }), ([, varName]) => base[varName] !== vars[varName])

const getIdentifier = ({ name }: { readonly name: string }) =>
  name.replaceAll(/-([a-z0-9])/g, (_match, c: string) => c.toUpperCase())

export const mapVarsToThemeSource = ({
  tokens,
  name,
  isDefault,
  vars,
  modes,
  tokensImport
}: MapVarsToThemeSourceInput): string => {
  const groups = Record.toEntries(tokens as Readonly<Record<string, AnyGroup>>)
  const modeSources = Array.getSomes(
    Array.map(Record.toEntries(modes), ([mode, modeVars]) => {
      const merged = { ...vars, ...modeVars }
      const changed = Array.filter(groups, ([, group]) => isChanged({ group, base: vars, vars: merged }))
      return Match.value(changed.length).pipe(
        Match.when(0, () => Option.none()),
        Match.orElse(() =>
          Option.some(`    ${mode}: ${getLayerSource({ groups: changed, vars: merged, indent: "    " })}`)
        )
      )
    })
  )
  return [
    `import { Tokens } from ${JSON.stringify(tokensImport)}`,
    'import * as Theme from "@weft/design-system/theme"',
    'import { Layer } from "effect"',
    "",
    `export const ${getIdentifier({ name })} = Theme.make(Tokens, {`,
    `  name: ${JSON.stringify(name)},`,
    ...Match.value(isDefault).pipe(
      Match.when(true, () => ["  default: true,"]),
      Match.orElse(() => [])
    ),
    `  layer: ${getLayerSource({ groups, vars, indent: "  " })}${Match.value(modeSources.length).pipe(
      Match.when(0, () => ""),
      Match.orElse(() => ",")
    )}`,
    ...Match.value(modeSources.length).pipe(
      Match.when(0, () => []),
      Match.orElse(() => ["  modes: {", modeSources.join(",\n"), "  }"])
    ),
    "})",
    ""
  ].join("\n")
}
