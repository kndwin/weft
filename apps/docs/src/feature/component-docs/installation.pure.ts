import { Array, Match, Option } from "effect"
import { mapRendererToUiName, mapValueToSource } from "../../platform/platforms/platforms.pure.map.ts"
import {
  nativeInstallation,
  reactNativeInstallation,
  reactTerminalInstallation,
  reactWebInstallation,
  terminalInstallation,
  uiModule
} from "./installation.constant.ts"
import type { GetInstallationInput, GetReactInstallationInput, Installation } from "./installation.schema.ts"

export const getInstallation = ({ id, platform, target }: GetInstallationInput): Option.Option<Installation> => {
  const recipe = Match.value(platform).pipe(
    Match.when("terminal", () => terminalInstallation),
    Match.orElse(() => nativeInstallation)
  )
  return Option.map(Option.fromNullishOr(target), ({ specimen, ...renderer }) => {
    const { component, module } = mapRendererToUiName(renderer)
    const importLine = `import { ${component} } from "${uiModule}/${module}"`
    return {
      command: `pnpm weft add ${id} --platform ${recipe.flag}`,
      importLine,
      usage: [
        ...recipe.imports.slice(0, -2),
        importLine,
        ...recipe.imports.slice(-2),
        "",
        `const App = ${recipe.define}({`,
        '  name: "App",',
        "  props: Schema.Struct({ look: LookSchema }),",
        "  model: Schema.Struct({}),",
        "  message: Schema.Never",
        "}).make({",
        "  init: () => ({}),",
        `  view: (h) => ${component}(h, h.props.look, ${mapValueToSource({ value: specimen })})`,
        "})",
        "",
        ...recipe.mount
      ].join("\n"),
      packages: recipe.packages
    }
  })
}

const getComponentName = ({ id }: { readonly id: string }) =>
  id
    .split("-")
    .map((word) => `${word.slice(0, 1).toUpperCase()}${word.slice(1)}`)
    .join("")

const getJsxProps = ({ specimen }: { readonly specimen: Readonly<Record<string, unknown>> }) =>
  Array.map(Object.entries(specimen), ([key, value]) =>
    Match.value(value).pipe(
      Match.when(true, () => ` ${key}`),
      Match.when(Match.string, (text) => ` ${key}=${JSON.stringify(text)}`),
      Match.orElse((other) => ` ${key}={${mapValueToSource({ value: other })}}`)
    )
  ).join("")

export const getReactInstallation = ({ id, platform, specimen = {} }: GetReactInstallationInput): Installation => {
  const component = getComponentName({ id })
  const importLine = `import { ${component} } from "${uiModule}/${id}"`
  const native = Match.value(platform).pipe(
    Match.when("web", () => undefined),
    Match.when("terminal", () => reactTerminalInstallation),
    Match.orElse(() => reactNativeInstallation)
  )
  const recipe = native ?? reactWebInstallation
  const look = Match.value(native).pipe(
    Match.when(undefined, () => ({ lines: [] as ReadonlyArray<string>, prop: "" })),
    Match.orElse((installation) => ({ lines: [installation.look, ""], prop: " look={look}" }))
  )
  return {
    command: `pnpm weft add ${id}${recipe.flag} --renderer react`,
    importLine,
    usage: [
      ...recipe.imports,
      importLine,
      "",
      ...look.lines,
      `const App = () => <${component}${look.prop}${getJsxProps({ specimen })} />`,
      "",
      ...recipe.mount
    ].join("\n"),
    packages: recipe.packages
  }
}
