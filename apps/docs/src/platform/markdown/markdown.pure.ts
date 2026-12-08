import { manifest } from "@weft/components/manifest"
import { Array, Match, Record } from "effect"
import {
  getInstallationSection,
  getLoomSection,
  getReactSections
} from "../../feature/component-docs/component-docs.pure.ts"
import { getStartedNotice, getStartedSteps } from "../../feature/get-started/get-started.constant.ts"
import { systemPages } from "../../feature/system/system.constant.ts"
import { heroCode, heroTagline, heroTitle } from "../../feature/introduction/introduction.constant.ts"
import { llmsSections } from "../../feature/llms/llms.constant.ts"
import { themesIntro, themingSections } from "../../feature/theming/theming.constant.ts"
import { CodeBlockSchema, type ContentSection } from "../content/block.schema.ts"
import { sources } from "../content/content.constant.ts"
import type { Page } from "../content/content.schema.ts"
import {
  notFoundDescription,
  notFoundTitle,
  redirects,
  siteDescription,
  siteTitle,
  siteUrl
} from "../content/site.constant.ts"
import { mapSourceToRecipe } from "../example/example.pure.map.ts"
import { examples } from "../example/registry.constant.ts"
import { getThemeVars } from "../theme/theme.pure.ts"
import { themes } from "../theme/themes.constant.ts"
import { mapBlockToMarkdown } from "./markdown.pure.map.ts"
import type {
  GetMarkdownFilesInput,
  GetNotFoundShellInput,
  GetPageMarkdownInput,
  GetPageShellInput,
  GetRedirectsFileInput,
  GetShellFilesInput,
  MarkdownFile
} from "./markdown.schema.ts"

const getSectionMarkdown = ({ section, level = "##" }: { readonly section: ContentSection; readonly level?: string }) =>
  [`${level} ${section.heading}`, ...Array.map(section.blocks, (block) => mapBlockToMarkdown({ block }))].join("\n\n")

const getExamplesMarkdown = ({ page }: { readonly page: Page }) =>
  Array.map(
    Array.filter(examples, (example) => example.page === page.id),
    (example) =>
      `### ${example.title}\n\n${mapBlockToMarkdown({
        block: CodeBlockSchema.make({ code: mapSourceToRecipe({ source: example.source.trim() }), title: example.file })
      })}`
  )

const getTokensMarkdown = ({ theme }: { readonly theme: (typeof themes)[number] }) => {
  const vars = getThemeVars({ theme, mode: "light" })
  return Record.toEntries(manifest.tokens).map(([group, tokens]) =>
    [
      `## ${group}`,
      `Kind: ${tokens.kind}. Values are ${theme.name}'s, in light mode.`,
      "| Token | CSS variable | Value |\n| :-- | :-- | :-- |",
      ...tokens.keys.map((key) => {
        const name = `--${tokens.prefix}-${key.replaceAll(".", "_")}`
        return `| \`${group}.${key}\` | \`${name}\` | \`${vars[name] ?? ""}\` |`
      })
    ].join("\n")
  )
}

const getSystemMarkdown = ({ page }: { readonly page: Page }): ReadonlyArray<string> => {
  const { notice, sections } = systemPages[page.system ?? "overview"]
  return [
    ...Match.value(notice).pipe(
      Match.when(undefined, () => []),
      Match.orElse((block) => [mapBlockToMarkdown({ block })])
    ),
    ...sections.map((section) => getSectionMarkdown({ section }))
  ]
}

const getBodyMarkdown = ({ page }: { readonly page: Page }): ReadonlyArray<string> =>
  Match.value(page.id).pipe(
    Match.when("introduction", () => [
      `**${heroTagline}**`,
      mapBlockToMarkdown({ block: CodeBlockSchema.make({ code: heroCode, language: "ts" }) })
    ]),
    Match.when("get-started", () => [
      mapBlockToMarkdown({ block: getStartedNotice }),
      ...getStartedSteps.map((step, index) =>
        getSectionMarkdown({ section: { heading: `${index + 1}. ${step.heading}`, blocks: step.blocks } })
      )
    ]),
    Match.when("theming", () => [
      ...themingSections.map((section) => getSectionMarkdown({ section })),
      [
        "## Themes",
        themesIntro,
        ...themes.map((theme) =>
          mapBlockToMarkdown({
            block: CodeBlockSchema.make({
              code: sources.themes[theme.name as keyof typeof sources.themes],
              title: `packages/themes/${theme.name}/src/${theme.name}.theme.ts`
            })
          })
        )
      ].join("\n\n")
    ]),
    Match.when("llms", () => llmsSections.map((section) => getSectionMarkdown({ section }))),
    Match.when("tokens", () => getTokensMarkdown({ theme: themes[0]! })),
    Match.orElse(() =>
      Match.value(page.area).pipe(
        Match.when("System", () => getSystemMarkdown({ page })),
        Match.when("Platforms", () => getSystemMarkdown({ page })),
        Match.when("Components", () => [
          ["## Examples", ...getExamplesMarkdown({ page })].join("\n\n"),
          getSectionMarkdown({ section: getInstallationSection({ page }) }),
          ...getLoomSection({ page }).map((section) => getSectionMarkdown({ section })),
          getSectionMarkdown({
            section: {
              heading: "React",
              blocks: getReactSections({ page }).flatMap((section) => section.blocks)
            }
          })
        ]),
        Match.orElse(() => [["## Examples", ...getExamplesMarkdown({ page })].join("\n\n")])
      )
    )
  )

const getSystemPath = ({ page }: { readonly page: Page }) =>
  Match.value(page.system ?? "overview").pipe(
    Match.when("overview", () => "/system"),
    Match.orElse((slug) => `/system/${slug}`)
  )

const getPlatformPath = ({ page }: { readonly page: Page }) =>
  Match.value(page.system ?? "platforms").pipe(
    Match.when("platforms", () => "/platforms"),
    Match.orElse((slug) => `/platforms/${slug}`)
  )

export const getPagePath = ({ page }: GetPageMarkdownInput): string =>
  Match.value(page.area).pipe(
    Match.when("Components", () => `/components/${page.id}`),
    Match.when("Templates", () => `/templates/${page.id}`),
    Match.when("System", () => getSystemPath({ page })),
    Match.when("Platforms", () => getPlatformPath({ page })),
    Match.orElse(() =>
      Match.value(page.id).pipe(
        Match.when("introduction", () => "/"),
        Match.orElse((id) => `/guide/${id}`)
      )
    )
  )

export const getMarkdownPath = ({ page }: GetPageMarkdownInput): string =>
  Match.value(getPagePath({ page })).pipe(
    Match.when("/", () => "/index.md"),
    Match.orElse((path) => `${path}.md`)
  )

export const getPageMarkdown = ({ page }: GetPageMarkdownInput): string =>
  [
    `# ${Match.value(page.id).pipe(
      Match.when("introduction", () => heroTitle),
      Match.orElse(() => page.title)
    )}`,
    page.lead,
    ...getBodyMarkdown({ page })
  ].join("\n\n") + "\n"

export const getLlmsIndex = ({ pages }: GetMarkdownFilesInput): string =>
  [
    "# Weft",
    "> Recipe-based components for Effect UI that render on the web, in a terminal, and on iOS and Android. Copy them in with weft add; a theme fills the token contract with Effect layers.",
    `The whole site in one file: ${siteUrl}/llms-full.txt`,
    ...Array.dedupe(Array.map(pages, (page) => page.section)).map((section) =>
      [
        `## ${section}`,
        ...Array.filter(pages, (page) => page.section === section).map(
          (page) => `- [${page.title}](${siteUrl}${getMarkdownPath({ page })}): ${page.lead}`
        )
      ].join("\n")
    )
  ].join("\n\n") + "\n"

export const getLlmsFull = ({ pages }: GetMarkdownFilesInput): string =>
  pages.map((page) => getPageMarkdown({ page })).join("\n---\n\n")

export const getSitemap = ({ pages }: GetMarkdownFilesInput): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((page) => `  <url><loc>${siteUrl}${getPagePath({ page })}</loc></url>`),
    "</urlset>"
  ].join("\n") + "\n"

const getEscapedAttribute = ({ text }: { readonly text: string }) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

const getShellPath = ({ path }: { readonly path: string }) =>
  Match.value(path).pipe(
    Match.when("/", () => "/index.html"),
    Match.orElse((route) => `${route}.html`)
  )

export const getPageTitle = ({ page }: GetPageMarkdownInput): string =>
  Match.value(page.id).pipe(
    Match.when("introduction", () => siteTitle),
    Match.orElse(() => `${page.title} · weft`)
  )

export const getPageShell = ({ page, shell }: GetPageShellInput): string => {
  const title = getEscapedAttribute({ text: getPageTitle({ page }) })
  const description = getEscapedAttribute({ text: page.lead })
  const site = getEscapedAttribute({ text: siteDescription })
  return shell
    .replace(
      `<title>${siteTitle}</title>`,
      `<title>${title}</title>\n    <link rel="canonical" href="${siteUrl}${getPagePath({ page })}" />`
    )
    .replaceAll(`content="${site}"`, `content="${description}"`)
    .replace(`<meta property="og:title" content="${siteTitle}" />`, `<meta property="og:title" content="${title}" />`)
}

export const getNotFoundShell = ({ shell }: GetNotFoundShellInput): string =>
  shell
    .replace(
      `<title>${siteTitle}</title>`,
      `<title>${notFoundTitle}</title>\n    <meta name="robots" content="noindex" />`
    )
    .replaceAll(
      `content="${getEscapedAttribute({ text: siteDescription })}"`,
      `content="${getEscapedAttribute({ text: notFoundDescription })}"`
    )
    .replace(
      `<meta property="og:title" content="${siteTitle}" />`,
      `<meta property="og:title" content="${notFoundTitle}" />`
    )

export const getRedirectsFile = ({ redirects }: GetRedirectsFileInput): string =>
  redirects.map(({ from, to }) => `${from} ${to} 301`).join("\n") + "\n"

export const getShellFiles = ({ pages, shell }: GetShellFilesInput): ReadonlyArray<MarkdownFile> => [
  { path: "/sitemap.xml", content: getSitemap({ pages }) },
  { path: "/404.html", content: getNotFoundShell({ shell }) },
  { path: "/_redirects", content: getRedirectsFile({ redirects }) },
  ...pages.map((page) => ({
    path: getShellPath({ path: getPagePath({ page }) }),
    content: getPageShell({ page, shell })
  }))
]

export const getMarkdownFiles = ({ pages }: GetMarkdownFilesInput): ReadonlyArray<MarkdownFile> => [
  { path: "/llms.txt", content: getLlmsIndex({ pages }) },
  { path: "/llms-full.txt", content: getLlmsFull({ pages }) },
  ...pages.map((page) => ({ path: getMarkdownPath({ page }), content: getPageMarkdown({ page }) }))
]
