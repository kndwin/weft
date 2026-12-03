import { CodeBlock } from "@weft/components/code-block"
import { FileTree } from "@weft/components/file-tree"
import { HStack } from "@weft/components/layout/stack"
import { Select } from "@weft/components/select"
import { Text } from "@weft/components/text"
import type { Input } from "effect/ui/View"
import { Array, Match, Option, Record } from "effect"
import { examples, reactExamples } from "../../platform/example/registry.constant.ts"
import {
  platformEntries,
  platformTabs,
  reactScreenSources,
  recipeSources,
  themeRecipeSources,
  screenSources
} from "../../platform/platforms/platforms.constant.ts"
import { mapScreenSourceToCode } from "../../platform/platforms/platforms.pure.map.ts"
import { mapReactSourceToCode, mapSourceToRecipe } from "../../platform/example/example.pure.map.ts"
import { getRecipeFiles } from "../../platform/platforms/platforms.pure.ts"
import type { Platform } from "../../platform/platforms/platforms.schema.ts"
import { PlatformPreview } from "../../platform/platforms/platforms.view.ts"
import { ReactExamplePreview } from "../../platform/react-preview/react-preview.command.ts"
import { PlatformMark } from "../../platform/ui/brand.view.ts"
import { tourFolders, tourMains, tourReactMains, tourTemplates } from "./tour.constant.ts"
import { TourDef } from "./tour.define.ts"
import { type TourHandle, type TourModel, TourMessageSchema } from "./tour.schema.ts"

const getPascal = (page: string) =>
  page
    .split("-")
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join("")

const getTitle = (page: string) => tourTemplates.find((entry) => entry.page === page)?.title ?? getPascal(page)

const getReactName = (page: string) =>
  Option.getOrElse(
    Option.flatMap(Option.fromNullishOr(reactExamples.find((e) => e.page === page)), (example) =>
      Option.fromNullishOr(example.source.match(/export const ([A-Z]\w*)/)?.[1])
    ),
    () => getPascal(page)
  )

const getRecipes = (page: string) =>
  Array.dedupe(
    Array.fromIterable(
      (examples.find((e) => e.page === page)?.source ?? "").matchAll(/@weft\/components\/(?:[a-z-]+\/)?([a-z-]+)"/g)
    )
      .map((match) => match[1]!)
      .filter((recipe) => Object.keys(recipeSources).some((path) => path.endsWith(`/${recipe}.component.recipe.ts`)))
  )
const tourPath = `${tourFolders[0]}/`
const border = "1px solid var(--gray-6)"

const zooms: Readonly<Record<Platform, string>> = { web: "1", terminal: "0.9", ios: "0.75", android: "0.75" }

const Pane = TourDef.fragment(
  (
    h,
    flex: string,
    header: Input<typeof TourMessageSchema.Type, never>,
    content: Input<typeof TourMessageSchema.Type, never>
  ) =>
    h.div
      .attr(
        "style",
        `display:flex;flex-direction:column;min-width:0;border-inline-start:${border};margin-inline-start:-1px;flex:${flex}`
      )
      .children(header, content)
)

const PaneHeader = TourDef.fragment((h, children: ReadonlyArray<Input<typeof TourMessageSchema.Type, never>>) =>
  HStack(h.div, { gap: "2", align: "center" })
    .attr("style", "min-height:44px;padding:12px 16px 8px;min-width:0")
    .children(...children)
)

const getTabStyle = (active: boolean) =>
  Match.value(active).pipe(
    Match.when(true, () => "background:var(--gray-1);color:var(--gray-12);box-shadow:0 0 0 1px var(--gray-7)"),
    Match.orElse(() => "background:transparent;color:var(--gray-11)")
  )

const Chrome = TourDef.fragment((h) =>
  h.div
    .attr(
      "style",
      `display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 12px;border-bottom:${border};background:var(--gray-2)`
    )
    .children(
      h.div
        .attr("aria-hidden", "true")
        .attr("style", "display:flex;gap:6px")
        .children(
          ...[0, 1, 2].map((dot) =>
            h.span
              .key(`dot-${dot}`)
              .attr("style", "width:10px;height:10px;border-radius:999px;background:var(--gray-6)")
          )
        ),
      h.div
        .attr("role", "tablist")
        .attr("aria-label", "Platform")
        .attr("style", `display:flex;gap:2px;padding:2px;border:${border};border-radius:var(--radius-3,8px)`)
        .children(
          ...platformTabs.map(({ value, label }) =>
            h.button
              .key(value)
              .attr("type", "button")
              .attr("role", "tab")
              .attr("aria-selected", `${value === h.props.platform}` as const)
              .attr(
                "style",
                `display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:0;border-radius:var(--radius-2,6px);cursor:pointer;${getTabStyle(value === h.props.platform)}`
              )
              .on("click", TourMessageSchema.PickedPlatform({ platform: value }))
              .children(PlatformMark(h, value, 13), Text(h.span, { size: "1", mono: true }).children(label))
          )
        )
    )
)

const Handle = TourDef.fragment((h, handle: TourHandle) =>
  h.div
    .attr("role", "separator")
    .attr("aria-orientation", "vertical")
    .attr("aria-label", `Resize the ${handle} panel`)
    .attr("data-tour-handle", handle)
    .attr(
      "style",
      "flex:none;width:10px;margin-inline:-5px;z-index:1;cursor:col-resize;touch-action:none;display:flex;align-items:center;justify-content:center"
    )
    .on("pointerdown", TourMessageSchema.StartedResize({ handle }))
    .children(
      h.div.attr(
        "style",
        "width:4px;height:36px;border-radius:999px;background:var(--gray-7);box-shadow:0 0 0 2px var(--gray-1);pointer-events:none"
      )
    )
)

const Label = TourDef.fragment((h, text: string) =>
  Text(h.p, { size: "1", tone: "muted", mono: true, caps: true, weight: "medium" }).children(text)
)

const Web = TourDef.fragment((h, template: string) =>
  Match.value(h.props.renderer).pipe(
    Match.when("react", () =>
      Option.match(Option.fromNullishOr(reactExamples.find((e) => e.page === template)), {
        onNone: () => h.div,
        onSome: (example) => h.div.key(example.id).onMount(ReactExamplePreview({ id: example.id }))
      })
    ),
    Match.orElse(() =>
      Option.match(Option.fromNullishOr(examples.find((e) => e.page === template)), {
        onNone: () => h.div,
        onSome: (example) => h.div.children(example.component(h, { key: `tour-${example.id}` }))
      })
    )
  )
)

const isWide = (template: string) => tourTemplates.some((entry) => entry.page === template && entry.wide)

const getStageStyle = (platform: Platform, template: string) =>
  Match.value({ platform, wide: isWide(template) }).pipe(
    Match.when({ platform: "web", wide: true }, () => "zoom:0.55;width:680px"),
    Match.orElse(() => `zoom:${zooms[platform]};max-width:100%`)
  )

const Stage = TourDef.fragment((h, template: string) =>
  h.div
    .attr("data-tour-stage", h.props.platform)
    .attr(
      "style",
      `flex:1;display:grid;place-items:center;padding:24px 16px;min-width:0;min-height:560px;max-height:680px;overflow:auto`
    )
    .children(
      h.div.attr("style", getStageStyle(h.props.platform, template)).children(
        PlatformPreview(h, {
          platform: h.props.platform,
          vars: h.props.vars,
          theme: h.props.theme,
          name: getTitle(template),
          entry: platformEntries[template],
          specimens: platformEntries[template]?.showcase ?? [],
          page: template,
          key: `tour-${template}-${h.props.platform}`,
          web: () => Web(h, template)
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

const getKind = (path: string) =>
  Match.value(path).pipe(
    Match.when(
      (value) => value.startsWith(`${tourPath}recipes/`),
      () => "recipe"
    ),
    Match.when(
      (value) => value.startsWith(tourPath),
      () => "override"
    ),
    Match.when(
      (value) => /\/(main|index)\.tsx?$/.test(value),
      () => "entry"
    ),
    Match.orElse(() => "template")
  )

const getThemed = (theme: string, file: { readonly name: string; readonly code: string; readonly path: string }) =>
  Option.match(
    Option.fromNullishOr(
      Object.entries(themeRecipeSources).find(
        ([path]) => path.includes(`/themes/${theme}/src/`) && path.endsWith(`/${file.name}`)
      )
    ),
    {
      onNone: () => ({ ...file, tag: getKind(file.path) }),
      onSome: ([, code]) => ({ ...file, code, tag: theme })
    }
  )

const getGroupFiles = (group: (typeof recipeGroups)[number], template: string, theme: string) =>
  getRecipes(template).flatMap((recipe) =>
    getRecipeFiles({ recipe, platform: group.platform, sources: recipeSources })
      .filter((file) => (file.name === `${recipe}.component.recipe.ts`) === group.shared)
      .map((file) => getThemed(theme, { ...file, path: `${tourPath}${group.folder}/${file.name}` }))
  )

const getMainFile = (platform: Platform, renderer: string) =>
  Match.value({ platform, renderer }).pipe(
    Match.when({ platform: "web", renderer: "react" }, () => tourMains.react),
    Match.when({ platform: "web" }, () => tourMains.web),
    Match.when({ platform: "terminal", renderer: "react" }, () => tourReactMains.terminal),
    Match.when({ platform: "terminal" }, () => tourMains.terminal),
    Match.when({ renderer: "react" }, () => tourReactMains.native),
    Match.orElse(() => tourMains.native)
  )

const getMain = (platform: Platform, renderer: string, template: string) => {
  const main = getMainFile(platform, renderer)
  return {
    name: main.name,
    code: main.code
      .replaceAll("LoginCard", getReactName(template))
      .replaceAll("Login", getPascal(template))
      .replaceAll("login", template)
  }
}

const findScreen = (template: string, suffix: string) =>
  Option.fromNullishOr(
    Object.entries(screenSources).find(([path]) => path.startsWith(`./screens/${template}-${suffix}.`))?.[1]
  ).pipe(Option.map((source) => mapScreenSourceToCode({ source })))

const findReactScreen = (template: string, suffix: string) =>
  Option.fromNullishOr(reactScreenSources[`./screens/${template}-react-${suffix}.component.tsx`]).pipe(
    Option.map((source) => mapReactSourceToCode({ source }))
  )

const getTemplate = (platform: Platform, renderer: string, template: string) =>
  Match.value({ platform, renderer }).pipe(
    Match.when({ platform: "web", renderer: "react" }, () =>
      Option.fromNullishOr(reactExamples.find((e) => e.page === template)).pipe(
        Option.map((example) => ({ name: `${template}.tsx`, code: mapReactSourceToCode({ source: example.source }) }))
      )
    ),
    Match.when({ platform: "web" }, () =>
      Option.fromNullishOr(examples.find((e) => e.page === template)).pipe(
        Option.map((example) => ({
          name: `${template}.ts`,
          code: mapSourceToRecipe({ source: example.source.trim() })
            .replaceAll(/^export const (?:title|order) = .*\n/gm, "")
            .replaceAll(/\n{3,}/g, "\n\n")
        }))
      )
    ),
    Match.when({ platform: "terminal", renderer: "react" }, () =>
      findReactScreen(template, "tui").pipe(Option.map((code) => ({ name: `${template}.tsx`, code })))
    ),
    Match.when({ renderer: "react" }, () =>
      findReactScreen(template, "native").pipe(Option.map((code) => ({ name: `${template}.tsx`, code })))
    ),
    Match.when({ platform: "terminal" }, () =>
      findScreen(template, "tui").pipe(Option.map((code) => ({ name: `${template}.tui.ts`, code })))
    ),
    Match.orElse(() =>
      findScreen(template, "native").pipe(Option.map((code) => ({ name: `${template}.native.ts`, code })))
    )
  )

const getAppFiles = (platform: Platform, renderer: string, template: string, theme: string) => [
  ...Option.toArray(getTemplate(platform, renderer, template)).map((file) => ({
    ...file,
    path: `src/${file.name}`,
    tag: getKind(`src/${file.name}`)
  })),
  ...[getMain(platform, renderer, template)].map((file) => ({
    ...file,
    path: `src/${file.name}`,
    tag: getKind(`src/${file.name}`)
  })),
  ...recipeGroups.flatMap((group) => getGroupFiles(group, template, theme))
]

const getSelected = (model: TourModel, platform: Platform, renderer: string, theme: string) => {
  const files = getAppFiles(platform, renderer, model.template, theme)
  return Option.getOrUndefined(
    Option.orElse(
      Array.findFirst(files, (file) => file.path === model.file),
      () => Array.head(files)
    )
  )
}

const Tree = TourDef.fragment((h, model: TourModel) => {
  const files = getAppFiles(h.props.platform, h.props.renderer, model.template, h.props.theme)
  const top = files.filter((file) => !file.path.startsWith(tourPath))
  const current = `${tourPath}${getFolderOf(h.props.platform)}/`
  return h.div.attr("style", "max-height:680px;overflow-y:auto;min-width:0").children(
    FileTree(h, {
      label: "Project files",
      nodes: [
        {
          name: "src",
          children: [
            {
              name: tourFolders[0].slice("src/".length),
              children: recipeGroups.map((group) => ({
                name: group.folder,
                children: getGroupFiles(group, model.template, h.props.theme).map((file) => ({
                  name: file.name,
                  tag: file.tag
                }))
              }))
            },
            ...top.map((file) => ({ name: file.name, tag: getKind(file.path) }))
          ]
        }
      ],
      expanded: ["src", tourFolders[0], ...recipeGroups.map((group) => `${tourPath}${group.folder}`)].filter(
        (folder) => !model.collapsed.includes(folder)
      ),
      selected: getSelected(model, h.props.platform, h.props.renderer, h.props.theme)?.path,
      highlighted: files.filter((file) => file.path.startsWith(current)).map((file) => file.path),
      onToggle: ({ path, open }) => TourMessageSchema.ToggledFolder({ path, open }),
      onSelect: ({ path }) => TourMessageSchema.PickedFile({ file: path })
    })
  )
})

const RecipeCode = TourDef.fragment((h, model: TourModel) =>
  Option.match(Option.fromNullishOr(getSelected(model, h.props.platform, h.props.renderer, h.props.theme)), {
    onNone: () => h.div,
    onSome: (file) =>
      h.div.attr("style", "min-width:0;max-height:680px;overflow:auto;padding:0 12px 12px").children(
        CodeBlock(h, {
          key: `tour-code-${file.path}`,
          code: file.code,
          title: file.path,
          lineNumbers: true
        })
      )
  })
)

const CodeTitle = TourDef.fragment((h, model: TourModel) =>
  Option.match(Option.fromNullishOr(getSelected(model, h.props.platform, h.props.renderer, h.props.theme)), {
    onNone: () => [Label(h, "Code")],
    onSome: (file) => [
      Text(h.span, { size: "2", weight: "semibold", mono: true })
        .attr("style", "white-space:nowrap;overflow:hidden;text-overflow:ellipsis")
        .children(file.name),
      Text(h.span, { size: "1", tone: "accent", mono: true }).children(file.tag)
    ]
  })
)

export const view = TourDef.view((h, model) =>
  h.section.attr("data-tour", "").children(
    h.div
      .attr("data-tour-row", "")
      .attr(
        "style",
        `display:flex;flex-wrap:wrap;background:var(--gray-1);border:${border};border-radius:var(--radius-4,12px);overflow:hidden;box-shadow:0 1px 2px rgb(0 0 0 / 0.04),0 12px 32px -12px rgb(0 0 0 / 0.12)${Match.value(
          model.resizing
        ).pipe(
          Match.when(undefined, () => ""),
          Match.orElse(() => ";user-select:none;cursor:col-resize")
        )}`
      )
      .children(
        Pane(
          h,
          `${model.files} 1 0;min-width:180px`,
          PaneHeader(h, [
            Select(h, {
              key: "tour-template",
              label: "Template",
              value: model.template,
              items: tourTemplates.map((entry) => ({ value: entry.page, label: `templates/${entry.page}` })),
              onPick: ({ value }) =>
                Match.value(value).pipe(
                  Match.when(Match.string, (template) => TourMessageSchema.PickedTemplate({ template })),
                  Match.orElse(() => undefined)
                )
            })
          ]),
          h.div.attr("style", "padding:0 8px 12px;min-width:0").children(Tree(h, model))
        ),
        Handle(h, "files"),
        Pane(h, `${model.code} 1 0;min-width:280px`, PaneHeader(h, CodeTitle(h, model)), RecipeCode(h, model)),
        Handle(h, "code"),
        Pane(h, `${1 - model.files - model.code} 1 0;min-width:300px`, Chrome(h), Stage(h, model.template))
      )
  )
)
