import { Button, ButtonLink } from "@weft/components/button"
import { Layout, LayoutContent, LayoutHeader, LayoutPanel, LayoutSlot } from "@weft/components/layout/layout"
import { Menu } from "@weft/components/menu"
import { Popover } from "@weft/components/popover"
import { ScrollArea } from "@weft/components/scroll-area"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Section } from "@weft/components/layout/section"
import { Text } from "@weft/components/text"
import { Head } from "@effect/ui"
import { type Html, HtmlHead } from "@effect/ui/html"
import { Array, Match, Option, Schema } from "effect"
import { PlatformSchema, RendererSchema } from "../platforms/platforms.schema.ts"
import { platformTabs } from "../platforms/platforms.constant.ts"
import { Blocks } from "../ui/blocks.view.ts"
import { NoticeBlockSchema } from "../content/block.schema.ts"
import { referenceReactNotice, templateReactNotice } from "./renderer-notice.constant.ts"
import {
  AndroidMark,
  AppleMark,
  AstryxMark,
  EffectMark,
  ReactMark,
  ShadcnMark,
  TerminalMark,
  WebMark
} from "../ui/brand.view.ts"
import { ComponentDocsPage } from "../../feature/component-docs/component-docs.view.ts"
import { GetStartedPage } from "../../feature/get-started/get-started.view.ts"
import { IntroductionPage } from "../../feature/introduction/introduction.view.ts"
import { ThemeBuilder } from "../../feature/theme-builder/theme-builder.component.ts"
import { getCustomThemeSource, getOverrides } from "@weft/components/customize"
import { getCustomThemeCommand } from "../../feature/theme-builder/customize.pure.ts"
import { mapVarsToInlineStyle } from "../../feature/theme-builder/customize.pure.map.ts"
import { isCustomized } from "../../feature/theme-builder/customize.pure.predicate.ts"
import { hasReactTemplate, TemplatePage } from "../../feature/templates/templates.view.ts"
import { ThemingPage } from "../../feature/theming/theming.view.ts"
import { LlmsPage } from "../../feature/llms/llms.view.ts"
import { TokensPage } from "../../feature/tokens/tokens.view.ts"
import { SystemPage } from "../../feature/system/system.view.ts"
import { PlatformMatrix } from "../platforms/matrix.view.ts"
import { platformEntries } from "../platforms/platforms.constant.ts"
import { getLlmsIndex, getMarkdownPath, getPageTitle } from "../markdown/markdown.pure.ts"
import { pages } from "../content/content.constant.ts"
import { notFoundTitle, relatedSites } from "../content/site.constant.ts"
import type { Page } from "../content/content.schema.ts"
import { type Area, AreaSchema } from "../content/system.schema.ts"
import { getMode, getTheme, getThemeVars } from "../theme/theme.pure.ts"
import { Logo } from "../ui/ui.view.ts"
import type { Look } from "../theme/theme.schema.ts"
import { themes } from "../theme/themes.constant.ts"
import { AppDef } from "./app.define.ts"
import { getPage, getPageArea, getPageRoute } from "./app.pure.ts"
import { AppRoute } from "./app.route.ts"
import { type AppModel, AppMessageSchema } from "./app.schema.ts"

type H = Html.H<typeof AppMessageSchema.Type>

const getModelMode = (model: AppModel) => getMode({ chosen: model.route.search.mode, system: model.system })

const getLook = (model: AppModel): Look => {
  const { theme } = model.route.search
  const mode = getModelMode(model)
  const vars = getOverrides({
    choices: model.choices,
    themes,
    theme: getTheme({ name: theme }),
    mode
  })
  return { theme, mode, style: mapVarsToInlineStyle({ vars }) || undefined }
}

const GitHubLink = (h: H) =>
  Text(h.a, { size: "2", tone: "muted" })
    .attr("href", "https://github.com/kndwin/weft")
    .attr("target", "_blank")
    .children("GitHub")

const WideLabel = (h: H, label: string) => LayoutSlot(h.span, { show: "wide" }).children(label)

const PlatformMark = (h: H, platform: string) =>
  Match.value(platform).pipe(
    Match.when("terminal", () => TerminalMark(h)),
    Match.when("ios", () => AppleMark(h)),
    Match.when("android", () => AndroidMark(h)),
    Match.orElse(() => WebMark(h))
  )

const PlatformMenu = (h: H, model: AppModel) =>
  Match.value(getPage({ route: model.route })?.area).pipe(
    Match.when(
      (area) => area === "Components" || area === "Templates",
      () => [
        Menu(h, {
          key: "platform-menu",
          size: "1",
          open: model.platformMenu,
          onOpenChange: ({ open }) => AppMessageSchema.ChangedPlatformMenu({ open }),
          onPick: ({ value }) =>
            Option.getOrUndefined(
              Option.map(Schema.decodeUnknownOption(PlatformSchema)(value), (platform) =>
                AppMessageSchema.PickedPlatform({ platform })
              )
            ),
          trigger: [
            PlatformMark(h, model.route.search.platform),
            WideLabel(h, platformTabs.find((tab) => tab.value === model.route.search.platform)?.label ?? "Web")
          ],
          icon: (value) => PlatformMark(h, value).attr("style", "flex:none;margin-inline-end:0.5em"),
          items: platformTabs.map(({ value, label }) => ({ value, label }))
        })
      ]
    ),
    Match.orElse(() => [])
  )

const Header = AppDef.fragment((h, model: AppModel) =>
  LayoutHeader(h.header).children(
    HStack(h.div, { gap: "2", align: "center" }).children(
      LayoutSlot(h.div, { show: "narrow" }).children(
        Button(h, {
          size: "1",
          tone: "ghost",
          onPress: AppMessageSchema.ToggledMenu(),
          label: Match.value(model.menu).pipe(
            Match.when(true, () => "Close menu"),
            Match.orElse(() => "Open menu")
          ),
          children: Match.value(model.menu).pipe(
            Match.when(true, () => "✕"),
            Match.orElse(() => "☰")
          )
        })
      ),
      ButtonLink(h.a.attr("href", AppRoute.print(getPageRoute({ id: "introduction", route: model.route }))), {
        tone: "ghost"
      }).children(Logo(h, 20), Text(h.span, { weight: "semibold", tone: "default" }).children("weft")),
      LayoutSlot(h.div, { show: "wide" }).children(AreaTabs(h, model))
    ),
    HStack(h.div, { gap: "2", align: "center", justify: "end" }).children(
      Button(h, {
        size: "1",
        onPress: AppMessageSchema.PressedMode(),
        label: Match.value(getModelMode(model)).pipe(
          Match.when("light", () => "Dark mode"),
          Match.orElse(() => "Light mode")
        ),
        children: Match.value(getModelMode(model)).pipe(
          Match.when("light", () => "☾"),
          Match.orElse(() => "☀")
        )
      }),
      ...PlatformMenu(h, model),
      Menu(h, {
        key: "renderer-menu",
        size: "1",
        open: model.rendererMenu,
        onOpenChange: ({ open }) => AppMessageSchema.ChangedRendererMenu({ open }),
        onPick: ({ value }) =>
          Option.getOrUndefined(
            Option.map(Schema.decodeUnknownOption(RendererSchema)(value), (renderer) =>
              AppMessageSchema.PickedRenderer({ renderer })
            )
          ),
        trigger: Match.value(model.route.search.renderer).pipe(
          Match.when("react", () => [ReactMark(h), WideLabel(h, "React")]),
          Match.orElse(() => [EffectMark(h), WideLabel(h, "Effect UI")])
        ),
        icon: (value) =>
          Match.value(value)
            .pipe(
              Match.when("react", () => ReactMark(h)),
              Match.orElse(() => EffectMark(h))
            )
            .attr("style", "flex:none;vertical-align:-0.15em;margin-inline-end:0.5em"),
        items: [
          { value: "effect-ui", label: "Effect UI" },
          { value: "react", label: "React" }
        ]
      }),
      Popover(h, {
        key: "theme-panel",
        size: "1",
        wide: true,
        flush: true,
        tone: Match.value(model.panel).pipe(
          Match.when(true, () => "primary" as const),
          Match.orElse(() => "neutral" as const)
        ),
        open: model.panel,
        onOpenChange: ({ open }) => AppMessageSchema.ChangedPanel({ open }),
        trigger: Match.value(isCustomized({ choices: model.choices })).pipe(
          Match.when(true, () => "Theme: custom"),
          Match.orElse(() => [
            Match.value(model.route.search.theme).pipe(
              Match.when("astryx", () => AstryxMark(h)),
              Match.orElse(() => ShadcnMark(h))
            ),
            WideLabel(h, `Theme: ${model.route.search.theme}`)
          ])
        ),
        children: [
          ScrollArea(h, {
            key: "theme-scroll",
            bare: true,
            label: "Theme",
            maxHeight: "calc(100vh - 96px)",
            children: [
              Section(h.div, { pad: "4" }).children(
                ThemeBuilder(h, {
                  key: "theme-builder",
                  props: {
                    theme: model.route.search.theme,
                    mode: getModelMode(model),
                    choices: model.choices
                  },
                  onEmit: {
                    PickedTheme: ({ theme }) => AppMessageSchema.PickedTheme({ theme }),
                    PickedMode: ({ mode }) => AppMessageSchema.PickedMode({ mode }),
                    Chose: ({ choices }) => AppMessageSchema.Chose({ choices }),
                    Reset: () => AppMessageSchema.ResetChoices(),
                    Closed: () => AppMessageSchema.ChangedPanel({ open: false })
                  }
                })
              )
            ]
          })
        ]
      }),
      LayoutSlot(h.div, { show: "wide" }).children(GitHubLink(h))
    )
  )
)

const PageLink = (h: H, model: AppModel, page: Page, text: string, current: boolean, fill: boolean) =>
  ButtonLink(
    h.a.attr("href", AppRoute.print(getPageRoute({ id: page.id, route: model.route }))).attr(
      "aria-current",
      Match.value(current).pipe(
        Match.when(true, () => "page"),
        Match.orElse(() => undefined)
      )
    ),
    { tone: "ghost", size: "1", fill }
  ).children(text)

const getAreaPages = (area: Area) => pages.filter((page) => getPageArea({ page }) === area)

const AreaTabs = AppDef.fragment((h, model: AppModel) => {
  const current = getPageArea({ page: getPage({ route: model.route }) })
  return HStack(h.nav, { gap: "1", wrap: true })
    .attr("aria-label", "Docs")
    .children(
      ...AreaSchema.literals.map((area) => PageLink(h, model, getAreaPages(area)[0]!, area, area === current, false))
    )
})

const Sidebar = AppDef.fragment((h, model: AppModel, current: Page | undefined) => {
  const areaPages = getAreaPages(getPageArea({ page: current }))
  return Section(h.div, { gap: "6", pad: "6" }).children(
    LayoutSlot(h.div, { show: "narrow" }).children(
      VStack(h.div, { gap: "3" }).children(AreaTabs(h, model), GitHubLink(h))
    ),
    ...Array.dedupe(areaPages.map((page) => page.section)).map((section) =>
      VStack(h.div, { gap: "1" }).children(
        Text(h.div, {
          size: "1",
          weight: "semibold",
          tone: "muted",
          caps: true
        }).children(section),
        ...areaPages
          .filter((page) => page.section === section)
          .map((page) => PageLink(h, model, page, page.title, page.id === current?.id, true))
      )
    ),
    VStack(h.div, { gap: "1" }).children(
      Text(h.div, { size: "1", weight: "semibold", tone: "muted", caps: true }).children("Related"),
      ...relatedSites.map((site) =>
        ButtonLink(h.a.attr("href", site.href), { tone: "ghost", size: "1", fill: true }).children(site.name)
      )
    )
  )
})

const Pager = AppDef.fragment((h, model: AppModel, page: Page) => {
  const areaPages = getAreaPages(getPageArea({ page }))
  const index = areaPages.indexOf(page)
  const link = (at: number, label: (p: Page) => string) =>
    Match.value(Array.get(areaPages, at)).pipe(
      Match.tag("None", () => h.span),
      Match.tag("Some", ({ value }) => PageLink(h, model, value, label(value), false, false)),
      Match.exhaustive
    )
  return HStack(h.nav, { justify: "between", gap: "3" }).children(
    link(index - 1, (p) => `← ${p.title}`),
    link(index + 1, (p) => `${p.title} →`)
  )
})

const withReactNotice = <A>(h: H, model: AppModel, text: string, content: A) =>
  Match.value(model.route.search.renderer).pipe(
    Match.when("react", () => [...Blocks(h, "react-notice", [NoticeBlockSchema.make({ text })], false), content]),
    Match.orElse(() => [content])
  )

const ReferenceBody = (h: H, model: AppModel, page: Page) =>
  Match.value(page.id).pipe(
    Match.when("tokens", () => {
      const { theme } = model.route.search
      const mode = getModelMode(model)
      const base = getTheme({ name: theme })
      return TokensPage(h, {
        ...getThemeVars({ theme: base, mode }),
        ...getOverrides({ choices: model.choices, themes, theme: base, mode })
      })
    }),
    Match.when("platforms", () => [
      ...SystemPage(h, "platforms"),
      PlatformMatrix(h, {
        rows: pages
          .filter((entry) => entry.area === "Components")
          .map((entry) => ({
            title: entry.title,
            href: AppRoute.print(getPageRoute({ id: entry.id, route: model.route })),
            terminal: platformEntries[entry.id]?.tui !== undefined,
            native: platformEntries[entry.id]?.native !== undefined
          }))
      })
    ]),
    Match.orElse(() => SystemPage(h, page.system ?? "overview"))
  )

const Body = AppDef.fragment((h, model: AppModel, page: Page) =>
  AppRoute.match(model.route, {
    Introduction: () =>
      IntroductionPage(
        h,
        {
          start: AppRoute.print(getPageRoute({ id: "get-started", route: model.route })),
          example: AppRoute.print(getPageRoute({ id: "dashboard", route: model.route }))
        },
        model.route.search.renderer
      ),
    GetStarted: () => GetStartedPage(h, model.route.search.renderer),
    Theming: () =>
      withReactNotice(
        h,
        model,
        referenceReactNotice,
        ThemingPage(
          h,
          {
            theme: model.route.search.theme,
            customized: isCustomized({ choices: model.choices }),
            custom: getCustomThemeSource({
              choices: model.choices,
              themes,
              theme: getTheme({ name: model.route.search.theme }),
              name: "custom",
              tokensImport: "./components/ui/tokens.ts"
            }),
            command: getCustomThemeCommand({
              theme: model.route.search.theme,
              choices: model.choices
            })
          },
          AppMessageSchema.ChangedPanel({ open: true })
        )
      ),
    Component: () => {
      const { theme } = model.route.search
      const mode = getModelMode(model)
      const base = getTheme({ name: theme })
      return ComponentDocsPage(h, page, getLook(model), {
        vars: {
          ...getThemeVars({ theme: base, mode }),
          ...getOverrides({ choices: model.choices, themes, theme: base, mode })
        },
        platform: model.route.search.platform,
        renderer: model.route.search.renderer
      })
    },
    Template: () => {
      const { theme } = model.route.search
      const mode = getModelMode(model)
      const base = getTheme({ name: theme })
      const content = TemplatePage(h, page, getLook(model), {
        vars: {
          ...getThemeVars({ theme: base, mode }),
          ...getOverrides({ choices: model.choices, themes, theme: base, mode })
        },
        platform: model.route.search.platform,
        renderer: model.route.search.renderer
      })
      return Match.value(hasReactTemplate(page.id)).pipe(
        Match.when(true, () => [content]),
        Match.orElse(() => withReactNotice(h, model, templateReactNotice, content))
      )
    },
    Llms: () => LlmsPage(h, getLlmsIndex({ pages })),
    Tokens: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    Platforms: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    PlatformPage: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    System: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    SystemPage: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    Engines: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    EnginePage: () => withReactNotice(h, model, referenceReactNotice, ReferenceBody(h, model, page)),
    Loom: () => ReferenceBody(h, model, page),
    LoomPage: () => ReferenceBody(h, model, page),
    NotFound: () => []
  })
)

const Content = AppDef.fragment((h, model: AppModel) =>
  Match.value(getPage({ route: model.route })).pipe(
    Match.when(undefined, () =>
      VStack(h.div, { gap: "4" }).children(
        Text(h.h1, { size: "6", weight: "semibold" }).children("Not found"),
        Text(h.p, { size: "4", tone: "muted" }).children("There's no page at this address."),
        PageLink(h, model, pages[0]!, "Back to the introduction", false, false)
      )
    ),
    Match.orElse((page) =>
      VStack(h.div, { gap: "8" }).children(
        ...Match.value(page.id).pipe(
          Match.when("introduction", () => []),
          Match.orElse(() => [PageHeader(h, model, page)])
        ),
        ...Body(h, model, page),
        Pager(h, model, page)
      )
    )
  )
)

const PageHeader = AppDef.fragment((h, model: AppModel, page: Page) =>
  VStack(h.header, { gap: "2" }).children(
    HStack(h.div, {
      justify: "between",
      align: "center",
      gap: "2",
      wrap: true
    }).children(
      Text(h.div, {
        size: "2",
        tone: "muted",
        weight: "medium"
      }).children(page.section),
      HStack(h.div, { gap: "2", align: "center" }).children(
        Button(h, {
          size: "1",
          onPress: AppMessageSchema.PressedCopyPage(),
          label: "Copy this page as Markdown",
          children: Match.value(model.copied).pipe(
            Match.when(true, () => "Copied"),
            Match.orElse(() => "Copy page")
          )
        }),
        ButtonLink(h.a.attr("href", getMarkdownPath({ page })).attr("target", "_top"), {
          tone: "ghost",
          size: "1"
        }).children("Markdown")
      )
    ),
    Text(h.h1, { size: "6", weight: "semibold" }).children(page.title),
    Text(h.p, { size: "4", tone: "muted" }).children(page.lead)
  )
)

export const view = AppDef.view((h, model) => {
  const look = getLook(model)
  return Layout(h.div)
    .attr("data-theme", look.theme)
    .attr("data-mode", look.mode)
    .attr("style", look.style)
    .children(
      Header(h, model),
      LayoutPanel(h.nav, {
        side: "start",
        flush: true,
        drawer: true,
        collapse: !model.menu
      })
        .attr("aria-label", "Pages")
        .children(
          ScrollArea(h, {
            key: "sidebar",
            bare: true,
            label: "Pages",
            children: [Sidebar(h, model, getPage(model))]
          })
        ),
      LayoutContent(h.main, { wide: getPage({ route: model.route })?.id === "introduction" }).children(
        Content(h, model)
      )
    )
})

export const head = ({ model }: { readonly model: AppModel }) => {
  const page = getPage({ route: model.route })
  const title = Match.value(page).pipe(
    Match.when(undefined, () => notFoundTitle),
    Match.orElse((found) => getPageTitle({ page: found }))
  )
  return [
    HtmlHead.meta({ name: "color-scheme", content: getModelMode(model) }),
    HtmlHead.htmlData(
      "data-menu",
      Match.value(model.menu).pipe(
        Match.when(true, () => "open"),
        Match.orElse(() => "closed")
      )
    ),
    Head.title(title)
  ]
}
