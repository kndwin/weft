import { assert, describe, it } from "@effect/vitest"
import { Option } from "effect"
import {
  getComponentNames,
  getComponentPath,
  getImportLine,
  getLoomPath,
  getPlatformDir,
  getPlatformPackages
} from "./add.pure.ts"

const exports = {
  "./button": "./src/platform/button/button.component.ts",
  "./button-tui": "./src/platform/button/button-tui.component.ts",
  "./button-native": "./src/platform/button/button-native.component.ts",
  "./button-react": "./src/platform/button/button-react.component.tsx",
  "./button-react-tui": "./src/platform/button/button-react-tui.component.tsx",
  "./button-react-native": "./src/platform/button/button-react-native.component.tsx",
  "./button-rune": "./src/platform/button/button-rune.component.ts",
  "./button-gpui": "./src/platform/button/button-gpui.component.ts",
  "./button-swiftui": "./src/platform/button/button-swiftui.component.ts",
  "./stack-react": "./src/feature/layout/stack-react.component.tsx",
  "./layout/stack": "./src/feature/layout/stack.component.ts",
  "./stack-tui": "./src/feature/layout/stack-tui.component.ts",
  "./tokens": "./src/platform/token/contract.token.ts"
}

describe("getComponentNames", () => {
  it("lists web components by their short names, sorted", () => {
    // Arrange
    const input = { exports, platform: "web" as const, renderer: "effect-ui" as const }
    // Act
    const names = getComponentNames(input)
    // Assert
    assert.deepStrictEqual(names, ["button", "stack"])
  })

  it("lists the components a platform has a version of", () => {
    // Arrange
    const platforms = ["terminal", "native"] as const
    // Act
    const names = platforms.map((platform) => getComponentNames({ exports, platform, renderer: "effect-ui" }))
    // Assert
    assert.deepStrictEqual(names, [["button", "stack"], ["button"]])
  })
})

describe("getComponentNames for React", () => {
  it("lists each platform's React components, apart from the Effect UI ones", () => {
    // Arrange
    const platforms = ["web", "terminal", "native"] as const
    // Act
    const names = platforms.map((platform) => getComponentNames({ exports, platform, renderer: "react" }))
    // Assert
    assert.deepStrictEqual(names, [["button", "stack"], ["button"], ["button"]])
  })
})

describe("getComponentPath", () => {
  it("finds a component by its short or full name", () => {
    // Arrange
    const names = ["stack", "layout/stack"]
    // Act
    const paths = names.map((name) => getComponentPath({ exports, name, platform: "web", renderer: "effect-ui" }))
    // Assert
    assert.deepStrictEqual(paths, [
      Option.some("src/feature/layout/stack.component.ts"),
      Option.some("src/feature/layout/stack.component.ts")
    ])
  })

  it("finds a component's terminal and native versions", () => {
    // Arrange
    const platforms = ["terminal", "native"] as const
    // Act
    const paths = platforms.map((platform) =>
      getComponentPath({ exports, name: "button", platform, renderer: "effect-ui" })
    )
    // Assert
    assert.deepStrictEqual(paths, [
      Option.some("src/platform/button/button-tui.component.ts"),
      Option.some("src/platform/button/button-native.component.ts")
    ])
  })

  it("finds a component's desktop versions", () => {
    // Arrange
    const platforms = ["rune", "gpui", "swiftui"] as const
    // Act
    const paths = platforms.map((platform) =>
      getComponentPath({ exports, name: "button", platform, renderer: "effect-ui" })
    )
    // Assert
    assert.deepStrictEqual(paths, [
      Option.some("src/platform/button/button-rune.component.ts"),
      Option.some("src/platform/button/button-gpui.component.ts"),
      Option.some("src/platform/button/button-swiftui.component.ts")
    ])
  })

  it("finds nothing for a platform the component has no version for", () => {
    // Arrange
    const input = { exports, name: "layout/stack", platform: "native" as const, renderer: "effect-ui" as const }
    // Act
    const path = getComponentPath(input)
    // Assert
    assert.deepStrictEqual(path, Option.none())
  })

  it("finds nothing for a module that isn't a component", () => {
    // Arrange
    const name = "tokens"
    // Act
    const path = getComponentPath({ exports, name, platform: "web", renderer: "effect-ui" })
    // Assert
    assert.deepStrictEqual(path, Option.none())
  })
})

describe("getImportLine", () => {
  it("imports the copied component through @/ when it lives under src", () => {
    // Arrange
    const input = {
      dir: "src/components/ui",
      path: "src/feature/switch/switch-tui.component.ts",
      source: "export const SwitchTui = () => null\nexport const SwitchTuiRecipe = {}"
    }
    // Act
    const line = getImportLine(input)
    // Assert
    assert.strictEqual(line, 'import { Switch } from "@/components/ui/switch"')
  })

  it("imports from the folder as given otherwise", () => {
    // Arrange
    const input = {
      dir: "app/ui/",
      path: "src/feature/layout/stack.component.ts",
      source: "export const HStack = () => null\nexport const VStack = () => null"
    }
    // Act
    const line = getImportLine(input)
    // Assert
    assert.strictEqual(line, 'import { HStack, VStack } from "app/ui/stack"')
  })
})

describe("getPlatformDir", () => {
  it("keeps the folder when adding for one platform", () => {
    // Arrange
    const platforms = ["web", "terminal", "native"] as const
    // Act
    const dirs = platforms.map((platform) =>
      getPlatformDir({ dir: "src/components/ui", platform, platforms: [platform] })
    )
    // Assert
    assert.deepStrictEqual(dirs, ["src/components/ui", "src/components/ui", "src/components/ui"])
  })

  it("gives each non-web platform its own folder when adding for several", () => {
    // Arrange
    const platforms = ["web", "terminal", "native"] as const
    // Act
    const dirs = platforms.map((platform) => getPlatformDir({ dir: "src/components/ui/", platform, platforms }))
    // Assert
    assert.deepStrictEqual(dirs, ["src/components/ui/", "src/components/ui/terminal", "src/components/ui/native"])
  })
})

describe("getComponentPath for React", () => {
  it("finds a component's React version on each platform", () => {
    // Arrange
    const platforms = ["web", "terminal", "native"] as const
    // Act
    const paths = platforms.map((platform) =>
      getComponentPath({ exports, name: "button", platform, renderer: "react" })
    )
    // Assert
    assert.deepStrictEqual(paths, [
      Option.some("src/platform/button/button-react.component.tsx"),
      Option.some("src/platform/button/button-react-tui.component.tsx"),
      Option.some("src/platform/button/button-react-native.component.tsx")
    ])
  })
})

describe("getLoomPath for React", () => {
  it("points a React component at its .loom.tsx", () => {
    // Arrange
    const path = "src/feature/checkbox/checkbox-react.component.tsx"
    // Act
    const loom = getLoomPath({ path })
    // Assert
    assert.strictEqual(loom, "src/feature/checkbox/checkbox-react.loom.tsx")
  })
})

describe("getPlatformPackages", () => {
  it("names each platform's runtime packages", () => {
    // Arrange
    const platforms = ["web", "terminal", "native"] as const
    // Act
    const packages = platforms.map((platform) => getPlatformPackages({ platform, renderer: "effect-ui" }))
    // Assert
    assert.deepStrictEqual(packages, [
      [],
      ["@effect/ui-opentui", "@opentui/core", "@weft/engine-tui", "@weft/theme-shadcn"],
      ["@effect/ui-native", "react-native", "@weft/engine-native"]
    ])
  })
})

describe("getLoomPath", () => {
  it("is the component's sibling .loom.ts", () => {
    // Arrange
    const path = "./src/feature/select/select.component.ts"
    // Act
    const loom = getLoomPath({ path })
    // Assert
    assert.strictEqual(loom, "./src/feature/select/select.loom.ts")
  })
})
