import { assert, describe, it } from "@effect/vitest"
import { getLlmsIndex, getMarkdownPath, getPageMarkdown, getPageTitle, getShellFiles } from "./markdown.pure.ts"

const button = {
  id: "button",
  area: "Components" as const,
  section: "Actions",
  title: "Button",
  lead: "A native button.",
  recipe: 'import * as Tokens from "../token/contract.token.ts"',
  recipeFile: "packages/components/src/platform/button/button.component.recipe.ts"
}

const introduction = {
  id: "introduction",
  area: "Guide" as const,
  section: "Start",
  title: "Introduction",
  lead: "Hi."
}

describe("getMarkdownPath", () => {
  it("adds .md to the page's address, and calls the home page index.md", () => {
    // Arrange
    const pages = [button, introduction]
    // Act
    const paths = pages.map((page) => getMarkdownPath({ page }))
    // Assert
    assert.deepStrictEqual(paths, ["/components/button.md", "/index.md"])
  })
})

describe("getPageMarkdown", () => {
  it("writes a component's examples and how to install it", () => {
    // Arrange
    const page = button
    // Act
    const markdown = getPageMarkdown({ page })
    // Assert
    assert.isTrue(markdown.startsWith("# Button\n\nA native button.\n\n## Examples"))
    assert.include(markdown, 'from "@/components/ui/button"')
    assert.include(markdown, "## Installation\n\n")
    assert.include(markdown, "```bash\npnpm weft add button\n```")
    assert.include(markdown, 'import * as Tokens from "./tokens.ts"')
  })
})

describe("getLlmsIndex", () => {
  it("lists each page under its section with a link to its Markdown", () => {
    // Arrange
    const pages = [introduction, button]
    // Act
    const index = getLlmsIndex({ pages })
    // Assert
    assert.include(index, "## Start\n- [Introduction](https://weft.kndwin.dev/index.md): Hi.")
    assert.include(index, "## Actions\n- [Button](https://weft.kndwin.dev/components/button.md)")
  })
})

describe("getShellFiles", () => {
  it("writes a sitemap, and an HTML file per page with its own title and canonical link", () => {
    // Arrange
    const shell = `<title>weft · a themeable design system</title><meta property="og:title" content="weft · a themeable design system" />`
    // Act
    const files = getShellFiles({ pages: [button, introduction], shell })
    // Assert
    assert.deepStrictEqual(
      files.map((file) => file.path),
      ["/sitemap.xml", "/404.html", "/_redirects", "/components/button.html", "/index.html"]
    )
    assert.include(files[0]?.content, "<loc>https://weft.kndwin.dev/components/button</loc>")
    assert.include(files[3]?.content, "<title>Button · weft</title>")
    assert.include(files[3]?.content, 'href="https://weft.kndwin.dev/components/button"')
    assert.include(files[3]?.content, '<meta property="og:title" content="Button · weft" />')
  })

  it("writes a 404 page that search engines skip, and a 301 for each old address", () => {
    // Arrange
    const shell = `<title>weft · a themeable design system</title><meta property="og:title" content="weft · a themeable design system" />`
    // Act
    const files = getShellFiles({ pages: [introduction], shell })
    // Assert
    assert.include(files[1]?.content, '<title>Not found · weft</title>\n    <meta name="robots" content="noindex" />')
    assert.include(files[1]?.content, '<meta property="og:title" content="Not found · weft" />')
    assert.include(files[2]?.content, "/get-started /guide/get-started 301\n")
  })
})

describe("getPageTitle", () => {
  it("names the site on the introduction, and the page elsewhere", () => {
    // Arrange
    const pages = [introduction, button]
    // Act
    const titles = pages.map((page) => getPageTitle({ page }))
    // Assert
    assert.deepStrictEqual(titles, ["weft · a themeable design system", "Button · weft"])
  })
})

describe("getPageMarkdown for the introduction", () => {
  it("opens with the site's name, like Warp's and Reed's", () => {
    // Arrange
    const page = introduction
    // Act
    const markdown = getPageMarkdown({ page })
    // Assert
    assert.isTrue(markdown.startsWith("# weft\n\n"))
  })
})
