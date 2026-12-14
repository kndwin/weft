import { NodeRuntime, NodeServices } from "@effect/platform-node"
import { Console, Effect, Option } from "effect"
import { Argument, Command, Flag } from "effect/cli"
import { runAdd } from "../../feature/add/add.build.ts"
import { runInstall } from "../../feature/install/install.build.ts"
import { runTheme } from "../../feature/theme/theme.build.ts"
import { loadPaths } from "../config/config.build.ts"

const fail = (error: { readonly message: string }) =>
  Console.error(error.message).pipe(Effect.andThen(Effect.sync(() => (process.exitCode = 1))))

const overwrite = Flag.Boolean("overwrite").pipe(
  Flag.withDescription("Replace files you already have. Without it, your edits are kept."),
  Flag.withDefault(false)
)

const ui = Flag.String("ui").pipe(
  Flag.withDescription("Where your components live. Defaults to paths.ui in weft.config.ts, then src/components/ui."),
  Flag.optional
)

const renderer = Flag.Literals("renderer", ["effect-ui", "react"]).pipe(
  Flag.withDescription("The renderer your app uses. Defaults to renderer in weft.config.ts, then effect-ui."),
  Flag.optional
)

const add = Command.make(
  "add",
  {
    names: Argument.String("components").pipe(
      Argument.withDescription("Components to copy, e.g. button dialog stack. Leave empty to list them."),
      Argument.variadic()
    ),
    ui,
    platform: Flag.Literals("platform", ["web", "terminal", "native", "rune", "gpui", "swiftui"]).pipe(
      Flag.withDescription("The platform to add for. Defaults to platforms in weft.config.ts, then web."),
      Flag.optional
    ),
    renderer,
    overwrite,
    noLoom: Flag.Boolean("no-loom").pipe(
      Flag.withDescription("Skip each component's *.loom.ts, its playground and scenarios in Loom."),
      Flag.withDefault(false)
    )
  },
  (options) =>
    Effect.gen(function* () {
      const paths = yield* loadPaths(process.cwd(), { ui: options.ui, themes: Option.none() })
      return yield* runAdd({
        names: options.names,
        dir: paths.ui,
        overwrite: options.overwrite,
        loom: !options.noLoom,
        renderer: Option.getOrElse(options.renderer, () => paths.config.renderer),
        platforms: Option.match(options.platform, {
          onNone: () => paths.config.platforms,
          onSome: (platform) => [platform]
        })
      })
    }).pipe(Effect.catchTags({ UnknownComponentError: fail, InvalidConfigError: fail }))
).pipe(Command.withDescription("Copy components and everything they import into your app."))

const theme = Command.make(
  "theme",
  {
    base: Argument.String("base").pipe(
      Argument.withDescription("The theme to start from: shadcn, astryx or a brand theme such as linear or stripe.")
    ),
    name: Flag.String("name").pipe(Flag.withDescription("Your theme's name."), Flag.withDefault("brand")),
    dir: Flag.String("dir").pipe(
      Flag.withDescription("Where the theme file goes. Defaults to paths.themes in weft.config.ts, then src."),
      Flag.optional
    ),
    ui,
    choices: Flag.String("choices").pipe(
      Flag.withDescription('Choices from the theme panel on the docs site, e.g. "accent=blue,radius=radius-12px".'),
      Flag.optional
    ),
    overwrite
  },
  (options) =>
    Effect.gen(function* () {
      const paths = yield* loadPaths(process.cwd(), { ui: options.ui, themes: options.dir })
      return yield* runTheme({
        base: options.base,
        name: options.name,
        dir: paths.themes,
        ui: paths.ui,
        choices: options.choices,
        overwrite: options.overwrite
      })
    }).pipe(
      Effect.catchTags({
        UnknownThemeError: fail,
        InvalidThemeNameError: fail,
        UnknownChoiceError: fail,
        InvalidConfigError: fail
      })
    )
).pipe(Command.withDescription("Start your own theme from a shipped one, or from your theme-panel choices."))

const install = Command.make(
  "install",
  {
    dryRun: Flag.Boolean("dry-run").pipe(
      Flag.withDescription("Print what would be installed and written, and change nothing."),
      Flag.withDefault(false)
    ),
    packageManager: Flag.Literals("package-manager", ["pnpm", "npm", "yarn", "bun"]).pipe(
      Flag.withDescription("The package manager to install with. Detected from the lockfile when left out."),
      Flag.optional
    ),
    renderer: Flag.Literals("renderer", ["effect-ui", "react"]).pipe(
      Flag.withDescription("The renderer to set up: effect-ui (the default) or react."),
      Flag.withDefault("effect-ui")
    )
  },
  (options) => runInstall(options).pipe(Effect.catchTags({ UnpublishedCliError: fail, CommandFailedError: fail }))
).pipe(
  Command.withDescription(
    "Install Weft at this CLI's release with Effect UI or React, and add weft.config.ts, vite.config.ts and tsconfig.json if they're missing."
  )
)

const weft = Command.make("weft").pipe(Command.withSubcommands([install, add, theme]))

Command.run(weft, { version: "0.0.35" }).pipe(Effect.provide(NodeServices.layer), NodeRuntime.runMain)
