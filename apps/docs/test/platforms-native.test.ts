import { UiSchema } from "@effect/ui"
import * as Renderer from "@effect/ui/Renderer"
import * as Native from "@effect/ui-native/Native"
import * as NativeHost from "@effect/ui-native/NativeHost"
import { assert, describe, it } from "@effect/vitest"
import { shadcn } from "@weft/theme-shadcn"
import { Context, Effect, Match, Schema } from "effect"
import nativeSource from "../../../vendor/effect-ui/packages/ui-native/src/Native.ts?raw"
import * as MockHost from "../src/platform/mock-host/mock-host.make.ts"
import type { MockNode } from "../src/platform/mock-host/mock-host.schema.ts"
import type { PlatformEntry } from "../src/platform/platforms/platforms.schema.ts"
import { collectVisibleLabels, entries } from "./platforms.fixture.ts"

interface FabricNode {
  readonly viewName: string
  readonly props: Record<string, unknown>
  readonly children: Array<FabricNode>
}

type Rule =
  | { readonly _tag: "dimension" }
  | { readonly _tag: "color" }
  | { readonly _tag: "number" }
  | { readonly _tag: "string" }
  | { readonly _tag: "boolean" }
  | { readonly _tag: "literal"; readonly values: ReadonlySet<string> }
  | { readonly _tag: "structure" }

const interfaceBody = (name: string) => {
  const start = nativeSource.indexOf(`export interface ${name} `)
  return nativeSource.slice(start, nativeSource.indexOf("\n}\n", start))
}

const ruleOf = (type: string): Rule => {
  const text = type
    .replace(/\/\*\*.*?\*\//gs, "")
    .replace(/\|\s*undefined/g, "")
    .trim()
  const literals = [...text.matchAll(/"([^"]+)"/g)].map((match) => match[1]!)
  if (/Dimension|Length/.test(text) && !text.startsWith("readonly [")) {
    return { _tag: "dimension" }
  }
  if (/^Color$|Native\.Color/.test(text)) {
    return { _tag: "color" }
  }
  if (text === "number") {
    return { _tag: "number" }
  }
  if (text === "string") {
    return { _tag: "string" }
  }
  if (text === "boolean") {
    return { _tag: "boolean" }
  }
  if (literals.length > 0 && text.replace(/"[^"]+"|\||\s/g, "") === "") {
    return { _tag: "literal", values: new Set(literals) }
  }
  return { _tag: "structure" }
}

const rulesOf = (name: string): ReadonlyArray<readonly [string, Rule]> =>
  interfaceBody(name)
    .split(/\n\s*readonly /)
    .slice(1)
    .map((field) => {
      const colon = field.indexOf(":")
      return [field.slice(0, colon).replace("?", "").trim(), ruleOf(field.slice(colon + 1))] as const
    })

const viewRules = new Map([...rulesOf("LayoutStyle"), ...rulesOf("ViewStyle")])
const textOnly = new Map(rulesOf("TextStyle").filter(([key]) => !viewRules.has(key)))
const textRules = new Map([...viewRules, ...textOnly])

const propRules = new Map<string, Rule>([
  ["role", { _tag: "string" }],
  ["accessibilityLabel", { _tag: "string" }],
  ["accessibilityHint", { _tag: "string" }],
  ["accessibilityState", { _tag: "structure" }],
  ["accessibilityValue", { _tag: "structure" }],
  ["accessible", { _tag: "boolean" }],
  ["collapsable", { _tag: "boolean" }],
  ["focusable", { _tag: "boolean" }],
  ["ellipsizeMode", { _tag: "literal", values: new Set(["head", "middle", "tail", "clip"]) }],
  ["numberOfLines", { _tag: "number" }],
  ["text", { _tag: "string" }]
])

const hostViews = new Set(["RCTView", "RCTText", "RCTRawText", "RCTVirtualText", "RCTImageView"])
const textViews = new Set(["RCTText", "RCTVirtualText"])
const cssPattern = /\d(px|rem|em|vh|vw|ch)\b|var\(|calc\(|color-mix\(|oklch\(|hsl\(/
const colorPattern = /^(#[0-9a-f]{3,4}|#[0-9a-f]{6}|#[0-9a-f]{8}|rgba?\([^)]*\)|transparent)$/i

const checkValue = (rule: Rule, value: unknown): boolean =>
  Match.value(rule).pipe(
    Match.tag(
      "dimension",
      () =>
        (typeof value === "number" && Number.isFinite(value)) ||
        (typeof value === "string" && /^(-?\d+(\.\d+)?%|auto)$/.test(value))
    ),
    Match.tag("color", () => typeof value === "string" && colorPattern.test(value)),
    Match.tag("number", () => typeof value === "number" && Number.isFinite(value)),
    Match.tag("string", () => typeof value === "string"),
    Match.tag("boolean", () => typeof value === "boolean"),
    Match.tag("literal", ({ values }) => typeof value === "string" && values.has(value)),
    Match.tag(
      "structure",
      () => typeof value === "object" && value !== null && !cssPattern.test(JSON.stringify(value))
    ),
    Match.exhaustive
  )

const collectProblems = (node: FabricNode, parent: string): ReadonlyArray<string> => {
  const rules = Match.value(textViews.has(node.viewName)).pipe(
    Match.when(true, () => textRules),
    Match.orElse(() => viewRules)
  )
  const own = [
    ...[node.viewName].filter((name) => !hostViews.has(name)).map((name) => `<${name}> is not a React Native view`),
    ...[node.viewName]
      .filter((name) => name === "RCTRawText" && !textViews.has(parent))
      .map(() => `text "${String(node.props["text"])}" sits outside <Text>`),
    ...Object.entries(node.props).flatMap(([key, value]) => {
      if (/^on[A-Z]/.test(key) && typeof value === "boolean") {
        return []
      }
      const rule = rules.get(key) ?? propRules.get(key)
      if (rule === undefined) {
        const where = Match.value(textOnly.has(key)).pipe(
          Match.when(true, () => "a text style on a view"),
          Match.orElse(() => "not a React Native prop")
        )
        return [`${node.viewName}.${key} = ${JSON.stringify(value)} is ${where}`]
      }
      if (!checkValue(rule, value)) {
        return [`${node.viewName}.${key} = ${JSON.stringify(value)} is not a value React Native reads`]
      }
      return []
    })
  ]
  return [...own, ...node.children.flatMap((child) => collectProblems(child, node.viewName))]
}

const collectTexts = (node: FabricNode): ReadonlyArray<string> => [
  ...[node.props["text"]].filter((text): text is string => node.viewName === "RCTRawText" && typeof text === "string"),
  ...node.children.flatMap(collectTexts)
]

const collectMockTexts = (nodes: ReadonlyArray<MockNode | string>): ReadonlyArray<string> =>
  nodes.flatMap((node) =>
    Match.value(node).pipe(
      Match.when(Match.string, (text) => [text]),
      Match.orElse((element) => collectMockTexts(element.children))
    )
  )

const makeUi = (commit: (children: ReadonlyArray<FabricNode>) => void): NativeHost.UIManager => ({
  createNode: (_tag, viewName, _rootTag, props) => ({ viewName, props: { ...props }, children: [] }),
  cloneNodeWithNewProps: (node, props) => ({
    ...(node as FabricNode),
    props: { ...(node as FabricNode).props, ...props }
  }),
  cloneNodeWithNewChildren: (node) => ({ ...(node as FabricNode), children: [] }),
  cloneNodeWithNewChildrenAndProps: (node, props) => ({
    ...(node as FabricNode),
    props: { ...(node as FabricNode).props, ...props },
    children: []
  }),
  appendChild: (parent, child) => {
    ;(parent as FabricNode).children.push(child as FabricNode)
    return parent
  },
  createChildSet: () => [],
  appendChildToSet: (set, child) => {
    ;(set as Array<FabricNode>).push(child as FabricNode)
  },
  completeRoot: (_rootTag, set) => commit(set as ReadonlyArray<FabricNode>),
  registerEventHandler: () => undefined,
  dispatchCommand: () => undefined,
  getBoundingClientRect: () => null,
  sendAccessibilityEvent: () => undefined,
  setIsJSResponder: () => undefined,
  configureNextLayoutAnimation: () => undefined
})

const makeGallery = (entry: PlatformEntry, look: { readonly theme: typeof shadcn; readonly mode: string }) =>
  Native.component({
    name: "Gallery",
    model: Schema.Struct({}),
    message: UiSchema.TaggedEnum({ Noop: {} })
  }).make({
    init: () => ({}),
    update: { Noop: ($) => $.model },
    view: (h) =>
      h.view.children(
        ...entry.showcase.map(
          (specimen) => entry.native?.render(h as never, look, specimen) as ReturnType<typeof h.view.children>
        )
      )
  })

const renderOnFabric = (entry: PlatformEntry, mode: string, os: string) =>
  Effect.gen(function* () {
    const committed: Array<ReadonlyArray<FabricNode>> = []
    const device: Native.Device = {
      os,
      on: () => () => undefined,
      module: () => undefined,
      blur: () => undefined,
      color: (color) => color
    }
    const made = NativeHost.make({ ui: makeUi((set) => committed.push(set)), rootTag: 1, device })
    const services = Context.make(Renderer.Renderer, { host: made.host }).pipe(
      Context.add(Native.Host, made.operations)
    )
    yield* Effect.provideContext(
      Renderer.mount(makeGallery(entry, { theme: shadcn, mode }) as never, {} as never, made.root),
      services as never
    )
    yield* Effect.sleep(5)
    return committed[committed.length - 1] ?? []
  })

const rows = entries.filter(({ entry }) => entry.native !== undefined)

const cases = rows.flatMap((row) =>
  ["light", "dark"].flatMap((mode) => ["ios", "android"].map((os) => ({ ...row, mode, os })))
)

describe("Native components on the real Fabric host", () => {
  it("finds the catalog entries", () => {
    // Arrange
    const ids = rows.map(({ id }) => id)
    // Act
    const hasButton = ids.includes("button")
    // Assert
    assert.isTrue(hasButton)
  })

  it("flags what React Native can't draw", () => {
    // Arrange
    const node: FabricNode = {
      viewName: "RCTView",
      props: { paddingInline: "1rem", backgroundColor: "var(--gray-1)", fontSize: 14, alignItems: "middle" },
      children: [{ viewName: "div", props: {}, children: [] }]
    }
    // Act
    const problems = collectProblems(node, "")
    // Assert
    assert.strictEqual(problems.length, 5)
  })

  for (const { id, entry, mode, os } of cases) {
    it.live(`${id} (${os}, ${mode}) commits React Native views with valid styles`, () =>
      Effect.gen(function* () {
        // Arrange
        const program = renderOnFabric(entry, mode, os)
        // Act
        const tree = yield* program
        // Assert
        assert.isAbove(tree.length, 0, `${id}: nothing was committed`)
        assert.deepStrictEqual(
          tree.flatMap((node) => collectProblems(node, "")),
          []
        )
      }).pipe(Effect.scoped)
    )
  }

  for (const { id, entry } of rows) {
    it.live(`${id} shows its labels, and the docs mock shows the same text`, () =>
      Effect.gen(function* () {
        // Arrange
        const h = MockHost.make(["view", "text", "image"])
        const look = { theme: shadcn, mode: "dark" }
        const mock = entry.showcase.flatMap((specimen) =>
          collectMockTexts(MockHost.makeTree(entry.native?.render(h as never, look, specimen)))
        )
        // Act
        const tree = yield* renderOnFabric(entry, "dark", "ios")
        // Assert
        const texts = tree.flatMap(collectTexts)
        const joined = texts.join(" ").replace(/\s+/g, " ")
        for (const label of entry.showcase.flatMap(collectVisibleLabels)) {
          assert.include(joined, label.replace(/\s+/g, " "), `${id}: "${label}" is not on screen`)
        }
        assert.deepStrictEqual(
          texts,
          mock.filter((text) => text.length > 0)
        )
      }).pipe(Effect.scoped)
    )
  }
})
