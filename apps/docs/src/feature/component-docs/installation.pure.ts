import { Match, Option } from "effect"
import { mapRendererToUiName, mapValueToSource } from "../../platform/platforms/platforms.pure.map.ts"
import { nativeInstallation, terminalInstallation, uiModule } from "./installation.constant.ts"
import type { GetInstallationInput, Installation } from "./installation.schema.ts"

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
        ...recipe.imports,
        importLine,
        "",
        `const look = { theme: ${recipe.theme}, mode: "dark" }`,
        "",
        `const App = ${recipe.define}({ name: "App", model: Schema.Struct({}), message: Schema.Never }).make({`,
        "  init: () => ({}),",
        `  view: (h) => ${component}(h, look, ${mapValueToSource({ value: specimen })})`,
        "})",
        "",
        recipe.mount
      ].join("\n"),
      packages: recipe.packages
    }
  })
}
