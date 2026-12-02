import { Button } from "@weft/components/button"
import { CodeBlock } from "@weft/components/code-block"
import { FileTree } from "@weft/components/file-tree"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Menu } from "@weft/components/menu"
import { ScrollArea } from "@weft/components/scroll-area"
import { Text } from "@weft/components/text"
import type { Input } from "effect/ui/View"
import { Array, Match, Option, Record, Schema } from "effect"
import { examples, reactExamples } from "../../platform/example/registry.constant.ts"
import {
  platformEntries,
  platformTabs,
  reactScreenSources,
  recipeSources,
  screenSources
} from "../../platform/platforms/platforms.constant.ts"
import { mapScreenSourceToCode } from "../../platform/platforms/platforms.pure.map.ts"
import { mapReactSourceToCode, mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import { type Platform, PlatformSchema } from "../../platform/platforms/platforms.schema.ts"
import { PlatformPreview } from "../../platform/platforms/platforms.view.ts"
import { ReactExamplePreview } from "../../platform/react-preview/react-preview.command.ts"
import { getTheme, getThemeVars } from "../../platform/theme/theme.pure.ts"
import { themes } from "../../platform/theme/themes.constant.ts"
import { PlatformMark } from "../../platform/ui/brand.view.ts"
import {
  tourFolders,
  tourLead,
  tourMains,
  tourReactMains,
  tourRecipes,
  tourTemplate,
  tourTitle
} from "./tour.constant.ts"
import { TourDef } from "./tour.define.ts"
import { type TourModel, TourMessageSchema } from "./tour.schema.ts"

const entry = platformEntries[tourTemplate]
const tourPath = `${tourFolders[0]}/`
const border = "1px solid var(--gray-6)"

const zooms: Readonly<Record<Platform, string>> = { web: "1", terminal: "0.9", ios: "0.75", android: "0.75" }

const getVars = (model: TourModel) => getThemeVars({ theme: getTheme({ name: model.theme }), mode: model.mode })

const Pick = TourDef.fragment((h, active: boolean, label: string, onPress: typeof TourMessageSchema.Type) =>
  Button(h, {
    size: "1",
    tone: Match.value(active).pipe(
      Match.when(true, () => "primary" as const),
      Match.orElse(() => "ghost" as const)
    ),
    pressed: active,
    onPress,
    children: label
  })
)

const PlatformPicker = TourDef.fragment((h, model: TourModel) =>
  Menu(h, {
    key: "tour-platform",
    size: "1",
    open: model.platformMenu,
    onOpenChange: ({ open }) => TourMessageSchema.ChangedPlatformMenu({ open }),
    onPick: ({ value }) =>
      Option.getOrUndefined(
        Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), (platform) =>
          TourMessageSchema.PickedPlatform({ platform })
        )
      ),
    trigger: [
      PlatformMark(h, h.props.platform),
      platformTabs.find((tab) => tab.value === h.props.platform)?.label ?? "Web"
    ],
    icon: (value) => PlatformMark(h, value).attr("style", "flex:none;margin-inline-end:0.5em"),
    items: platformTabs.map(({ value, label }) => ({ value, label }))
  })
)

const Controls = TourDef.fragment((h, model: TourModel) =>
  HStack(h.div, { gap: "1", wrap: true, align: "center" }).children(
    ...themes.map((theme) =>
      Pick(h, theme.name === model.theme, theme.name, TourMessageSchema.PickedTheme({ theme: theme.name }))
    ),
    Text(h.span, { tone: "muted" }).children("·"),
    ...(["light", "dark"] as const).map((mode) =>
      Pick(h, mode === model.mode, mode, TourMessageSchema.PickedMode({ mode }))
    )
  )
)

const Cell = TourDef.fragment(
  (
    h,
    flex: string,
    header: Input<typeof TourMessageSchema.Type, never>,
    content: Input<typeof TourMessageSchema.Type, never>
  ) =>
    VStack(h.div, { gap: "3" })
      .attr("style", `padding:16px;min-width:0;box-shadow:0 0 0 1px var(--gray-6);flex:${flex}`)
      .children(header, content)
)

const Heading = TourDef.fragment((h, text: string) =>
  Text(h.p, { size: "1", tone: "muted", mono: true, caps: true }).children(text)
)

const Web = TourDef.fragment((h) =>
  Match.value(h.props.renderer).pipe(
    Match.when("react", () =>
      Option.match(Option.fromNullishOr(reactExamples.find((e) => e.page === tourTemplate)), {
        onNone: () => h.div,
        onSome: (example) => h.div.onMount(ReactExamplePreview({ id: example.id }))
      })
    ),
    Match.orElse(() =>
      Option.match(Option.fromNullishOr(examples.find((e) => e.page === tourTemplate)), {
        onNone: () => h.div,
        onSome: (example) => h.div.children(example.component(h, { key: `tour-${example.id}` }))
      })
    )
  )
)

const Stage = TourDef.fragment((h, model: TourModel) =>
  h.div
    .attr("data-tour-stage", h.props.platform)
    .attr(
      "style",
      `${Record.toEntries(getVars(model))
        .map(([name, value]) => `${name}:${value}`)
        .join(
          ";"
        )};flex:1;display:grid;place-items:center;background:var(--gray-2);border-radius:var(--radius-3,8px);padding:24px 16px;min-width:0;min-height:560px;overflow:hidden`
    )
    .children(
      h.div.attr("style", `zoom:${zooms[h.props.platform]};max-width:100%`).children(
        PlatformPreview(h, {
          platform: h.props.platform,
          vars: getVars(model),
          name: "Login",
          entry,
          specimens: entry?.showcase ?? [],
          page: tourTemplate,
          key: `tour-${h.props.platform}`,
          web: () => Web(h)
        })
      )
    )
)

const recipeGroups = [
  { folder: "recipes", platform: "web", shared: true },
  { folder: "web", platform: "web", shared: false },
  { folder: "terminal", platform: "terminal", shared: false },
  { folder: "native", platform: "ios", shared: false }
] as const

const getFolderOf = (platform: Platform) =>
  Match.value(platform).pipe(
    Match.when("web", () => "web"),
    Match.when("terminal", () => "terminal"),
    Match.orElse(() => "native")
  )

const getGroupFiles = (group: (typeof recipeGroups)[number]) =>
  tourRecipes.flatMap((recipe) =>
    getRecipeFiles({ recipe, platform: group.platform, sources: recipeSources })
      .filter((file) => (file.name === `${recipe}.component.recipe.ts`) === group.shared)
      .map((file) => ({ ...file, path: `${tourPath}${group.folder}/${file.name}` }))
  )

const getMain = (platform: Platform, renderer: string) =>
  Match.value({ platform, renderer }).pipe(
    Match.when({ platform: "web", renderer: "react" }, () => tourMains.react),
    Match.when({ platform: "web" }, () => tourMains.web),
    Match.when({ platform: "terminal", renderer: "react" }, () => tourReactMains.terminal),
    Match.when({ platform: "terminal" }, () => tourMains.terminal),
    Match.when({ renderer: "react" }, () => tourReactMains.native),
    Match.orElse(() => tourMains.native)
  )

const findScreen = (suffix: string) =>
  Option.fromNullishOr(
    Object.entries(screenSources).find(([path]) => path.startsWith(`./screens/${tourTemplate}-${suffix}.`))?.[1]
  ).pipe(Option.map((source) => mapScreenSourceToCode({ source })))

const findReactScreen = (suffix: string) =>
  Option.fromNullishOr(reactScreenSources[`./screens/${tourTemplate}-react-${suffix}.component.tsx`]).pipe(
    Option.map((source) => mapReactSourceToCode({ source }))
  )

const getTemplate = (platform: Platform, renderer: string) =>
  Match.value({ platform, renderer }).pipe(
    Match.when({ platform: "web", renderer: "react" }, () =>
      Option.fromNullishOr(reactExamples.find((e) => e.page === tourTemplate)).pipe(
        Option.map((example) => ({ name: "login.tsx", code: mapReactSourceToCode({ source: example.source }) }))
      )
    ),
    Match.when({ platform: "web" }, () =>
      Option.fromNullishOr(examples.find((e) => e.page === tourTemplate)).pipe(
        Option.map((example) => ({
          name: "login.ts",
          code: mapSourceToRecipe({ source: example.source.trim() })
            .replaceAll(/^export const (?:title|order) = .*\n/gm, "")
            .replaceAll(/\n{3,}/g, "\n\n")
        }))
      )
    ),
    Match.when({ platform: "terminal", renderer: "react" }, () =>
      findReactScreen("tui").pipe(Option.map((code) => ({ name: "login.tsx", code })))
    ),
    Match.when({ renderer: "react" }, () =>
      findReactScreen("native").pipe(Option.map((code) => ({ name: "login.tsx", code })))
    ),
    Match.when({ platform: "terminal" }, () =>
      findScreen("tui").pipe(Option.map((code) => ({ name: "login.tui.ts", code })))
    ),
    Match.orElse(() => findScreen("native").pipe(Option.map((code) => ({ name: "login.native.ts", code }))))
  )

const getAppFiles = (platform: Platform, renderer: string) => [
  ...Option.toArray(getTemplate(platform, renderer)).map((file) => ({ ...file, path: `src/${file.name}` })),
  ...[getMain(platform, renderer)].map((file) => ({ ...file, path: `src/${file.name}` })),
  ...recipeGroups.flatMap(getGroupFiles)
]

const getSelected = (model: TourModel, platform: Platform, renderer: string) => {
  const files = getAppFiles(platform, renderer)
  return Option.getOrUndefined(
    Option.orElse(
      Array.findFirst(files, (file) => file.path === model.file),
      () => Array.head(files)
    )
  )
}

const Tree = TourDef.fragment((h, model: TourModel) => {
  const files = getAppFiles(h.props.platform, h.props.renderer)
  const top = files.filter((file) => !file.path.startsWith(tourPath))
  const current = `${tourPath}${getFolderOf(h.props.platform)}/`
  return ScrollArea(h, {
    key: "tour-files",
    bare: true,
    maxHeight: "680px",
    label: "Project files",
    children: [
      FileTree(h, {
        label: "Project files",
        names: "full",
        nodes: [
          {
            name: "src",
            children: [
              {
                name: tourFolders[0].slice("src/".length),
                children: recipeGroups.map((group) => ({
                  name: group.folder,
                  children: getGroupFiles(group).map((file) => ({ name: file.name }))
                }))
              },
              ...top.map((file) => ({ name: file.name }))
            ]
          }
        ],
        expanded: ["src", tourFolders[0], ...recipeGroups.map((group) => `${tourPath}${group.folder}`)].filter(
          (folder) => !model.collapsed.includes(folder)
        ),
        selected: getSelected(model, h.props.platform, h.props.renderer)?.path,
        highlighted: files.filter((file) => file.path.startsWith(current)).map((file) => file.path),
        onToggle: ({ path, open }) => TourMessageSchema.ToggledFolder({ path, open }),
        onSelect: ({ path }) => TourMessageSchema.PickedFile({ file: path })
      })
    ]
  })
})

const RecipeCode = TourDef.fragment((h, model: TourModel) =>
  Option.match(Option.fromNullishOr(getSelected(model, h.props.platform, h.props.renderer)), {
    onNone: () => h.div,
    onSome: (file) =>
      h.div.attr("style", "min-width:0;max-height:680px;overflow:auto").children(
        CodeBlock(h, {
          key: `tour-code-${file.path}`,
          code: file.code,
          title: file.path,
          lineNumbers: true
        })
      )
  })
)

export const view = TourDef.view((h, model) =>
  VStack(h.section, { gap: "3" })
    .attr("data-tour", "")
    .children(
      HStack(h.div, { justify: "between", align: "end", gap: "4", wrap: true }).children(
        VStack(h.div, { gap: "1" }).children(
          Text(h.h2, { size: "5", weight: "semibold" }).children(tourTitle),
          Text(h.p, { size: "2", tone: "muted" }).children(tourLead)
        ),
        Controls(h, model)
      ),
      h.div
        .attr(
          "style",
          `display:flex;flex-wrap:wrap;background:var(--gray-1);border:${border};border-radius:var(--radius-4,12px);overflow:hidden`
        )
        .children(
          Cell(h, "1 1 0;min-width:200px", Heading(h, "Files"), Tree(h, model)),
          Cell(h, "2 1 0;min-width:320px", Heading(h, "Code"), RecipeCode(h, model)),
          Cell(
            h,
            "2 1 0;min-width:320px",
            HStack(h.div, { justify: "between", align: "center" }).children(
              Heading(h, "Login template"),
              PlatformPicker(h, model)
            ),
            Stage(h, model)
          )
        )
    )
)
