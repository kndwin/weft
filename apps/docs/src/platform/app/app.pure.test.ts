import { assert, describe, it } from "@effect/vitest"
import { AppRoute } from "./app.route.ts"
import { Match, Option } from "effect"
import { getCanonicalRoute, getPage, getPageArea, getPageRoute } from "./app.pure.ts"

const search = { theme: "astryx", mode: "dark" } as const

describe("app pages", () => {
  it("finds the page for a route, and none for the 404", () => {
    // Arrange
    const routes = [
      AppRoute.Component({ params: { id: "avatar" }, search }),
      AppRoute.NotFound({ params: { "*": "x" }, search })
    ]
    // Act
    const titles = routes.map((route) => getPage({ route })?.title)
    // Assert
    assert.deepStrictEqual(titles, ["Avatar", undefined])
  })

  it("links to a page, keeping the theme and mode", () => {
    // Arrange
    const route = AppRoute.SystemPage({ params: { id: "values" }, search })
    // Act
    const href = AppRoute.print(getPageRoute({ id: "code-block", route }))
    // Assert
    assert.strictEqual(href, "/components/code-block?theme=astryx&mode=dark")
  })

  it("links to the system pages under /system and platform pages under /platforms", () => {
    // Arrange
    const route = AppRoute.Introduction({ search })
    // Act
    const hrefs = ["system", "system-tokens", "platforms", "platforms-web-build", "tokens", "system-nope"].map((id) =>
      AppRoute.print(getPageRoute({ id, route }))
    )
    // Assert
    assert.deepStrictEqual(hrefs, [
      "/system?theme=astryx&mode=dark",
      "/system/tokens?theme=astryx&mode=dark",
      "/platforms?theme=astryx&mode=dark",
      "/platforms/web-build?theme=astryx&mode=dark",
      "/guide/tokens?theme=astryx&mode=dark",
      "/?theme=astryx&mode=dark"
    ])
  })

  it("sends the old engine and system addresses to their new pages", () => {
    // Arrange
    const routes = [
      AppRoute.EnginePage({ params: { id: "html-css-runtime" }, search }),
      AppRoute.EnginePage({ params: { id: "tui-output" }, search }),
      AppRoute.Engines({ search }),
      AppRoute.SystemPage({ params: { id: "values" }, search }),
      AppRoute.SystemPage({ params: { id: "parts" }, search }),
      AppRoute.SystemPage({ params: { id: "tokens" }, search })
    ]
    // Act
    const hrefs = routes.map((route) =>
      Match.value(getCanonicalRoute({ route })).pipe(
        Match.when(undefined, () => undefined),
        Match.orElse((canonical) => AppRoute.print(canonical))
      )
    )
    // Assert
    assert.deepStrictEqual(hrefs, [
      "/platforms/web-build?theme=astryx&mode=dark",
      "/platforms/terminal?theme=astryx&mode=dark",
      "/platforms?theme=astryx&mode=dark",
      "/guide/tokens?theme=astryx&mode=dark",
      "/system/recipes?theme=astryx&mode=dark",
      undefined
    ])
  })

  it("sends the old top-level guide addresses to /guide, keeping the theme and mode", () => {
    // Arrange
    const urls = ["/get-started?theme=astryx&mode=dark", "/theming", "/tokens?mode=nope", "/llms"]
    // Act
    const hrefs = urls.map((url) => Option.getOrUndefined(Option.map(AppRoute.parse(url), AppRoute.print)))
    // Assert
    assert.deepStrictEqual(hrefs, [
      "/guide/get-started?theme=astryx&mode=dark",
      "/guide/theming",
      "/guide/tokens",
      "/guide/llms"
    ])
  })

  it("puts each page in its tab", () => {
    // Arrange
    const routes = [
      AppRoute.PlatformPage({ params: { id: "terminal" }, search }),
      AppRoute.Tokens({ search }),
      AppRoute.System({ search }),
      AppRoute.Template({ params: { id: "inbox" }, search }),
      AppRoute.Component({ params: { id: "button" }, search }),
      AppRoute.Introduction({ search })
    ]
    // Act
    const areas = routes.map((route) => getPageArea({ page: getPage({ route }) }))
    // Assert
    assert.deepStrictEqual(areas, ["Platforms", "Guide", "System", "Templates", "Components", "Guide"])
  })
})
