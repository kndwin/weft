import { assert, describe, it } from "@effect/vitest"
import { AppRoute } from "./app.route.ts"
import { getPage, getPageArea, getPageRoute } from "./app.pure.ts"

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

  it("links to the system pages under /system", () => {
    // Arrange
    const route = AppRoute.Introduction({ search })
    // Act
    const hrefs = ["system", "system-engine", "system-nope"].map((id) => AppRoute.print(getPageRoute({ id, route })))
    // Assert
    assert.deepStrictEqual(hrefs, [
      "/system?theme=astryx&mode=dark",
      "/system/engine?theme=astryx&mode=dark",
      "/?theme=astryx&mode=dark"
    ])
  })

  it("puts templates in Templates, the design system and engine pages in System, and the rest in Components", () => {
    // Arrange
    const routes = [
      AppRoute.SystemPage({ params: { id: "runtime" }, search }),
      AppRoute.SystemPage({ params: { id: "tui" }, search }),
      AppRoute.SystemPage({ params: { id: "values" }, search }),
      AppRoute.System({ search }),
      AppRoute.Template({ params: { id: "inbox" }, search }),
      AppRoute.Component({ params: { id: "button" }, search }),
      AppRoute.NotFound({ params: { "*": "x" }, search })
    ]
    // Act
    const areas = routes.map((route) => getPageArea({ page: getPage({ route }) }))
    // Assert
    assert.deepStrictEqual(areas, ["System", "System", "System", "System", "Templates", "Components", "Components"])
  })
})
