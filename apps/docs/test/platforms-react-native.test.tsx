import { UiSchema } from "@effect/ui"
import * as Renderer from "@effect/ui/Renderer"
import * as Native from "@effect/ui-native/Native"
import * as NativeHost from "@effect/ui-native/NativeHost"
import { assert, describe, it } from "@effect/vitest"
import { shadcn } from "@weft/theme-shadcn"
import { Context, Effect, Match, Schema } from "effect"
import { Fragment, type ReactNode } from "react"
import { renderToString } from "react-dom/server"
import * as RN from "react-native"
import { vi } from "vitest"
import { AccordionReactNative } from "../../../packages/components/src/feature/accordion/accordion-react-native.component.tsx"
import { AvatarReactNative } from "../../../packages/components/src/feature/avatar/avatar-react-native.component.tsx"
import { CheckboxReactNative } from "../../../packages/components/src/feature/checkbox/checkbox-react-native.component.tsx"
import { CheckboxGroupReactNative } from "../../../packages/components/src/feature/checkbox/checkbox-group-react-native.component.tsx"
import { CodeBlockReactNative } from "../../../packages/components/src/feature/code-block/code-block-react-native.component.tsx"
import { CollapsibleReactNative } from "../../../packages/components/src/feature/collapsible/collapsible-react-native.component.tsx"
import { AutocompleteReactNative } from "../../../packages/components/src/feature/combobox/autocomplete-react-native.component.tsx"
import { ComboboxReactNative } from "../../../packages/components/src/feature/combobox/combobox-react-native.component.tsx"
import { CalendarReactNative } from "../../../packages/components/src/feature/date/calendar-react-native.component.tsx"
import { DateFieldReactNative } from "../../../packages/components/src/feature/date/date-field-react-native.component.tsx"
import { DatePickerReactNative } from "../../../packages/components/src/feature/date/date-picker-react-native.component.tsx"
import { RangeCalendarReactNative } from "../../../packages/components/src/feature/date/range-calendar-react-native.component.tsx"
import { AlertDialogReactNative } from "../../../packages/components/src/feature/dialog/alert-dialog-react-native.component.tsx"
import { DialogReactNative } from "../../../packages/components/src/feature/dialog/dialog-react-native.component.tsx"
import { DrawerReactNative } from "../../../packages/components/src/feature/drawer/drawer-react-native.component.tsx"
import { FieldReactNative } from "../../../packages/components/src/feature/field/field-react-native.component.tsx"
import { FieldsetReactNative } from "../../../packages/components/src/feature/fieldset/fieldset-react-native.component.tsx"
import { FileDropReactNative } from "../../../packages/components/src/feature/file-drop/file-drop-react-native.component.tsx"
import { CenterReactNative } from "../../../packages/components/src/feature/layout/center-react-native.component.tsx"
import { GridReactNative } from "../../../packages/components/src/feature/layout/grid-react-native.component.tsx"
import { LayoutReactNative } from "../../../packages/components/src/feature/layout/layout-react-native.component.tsx"
import { SectionReactNative } from "../../../packages/components/src/feature/layout/section-react-native.component.tsx"
import { StackReactNative } from "../../../packages/components/src/feature/layout/stack-react-native.component.tsx"
import { ContextMenuReactNative } from "../../../packages/components/src/feature/menu/context-menu-react-native.component.tsx"
import { MenuReactNative } from "../../../packages/components/src/feature/menu/menu-react-native.component.tsx"
import { MenubarReactNative } from "../../../packages/components/src/feature/menu/menubar-react-native.component.tsx"
import { NavigationMenuReactNative } from "../../../packages/components/src/feature/navigation-menu/navigation-menu-react-native.component.tsx"
import { NumberFieldReactNative } from "../../../packages/components/src/feature/number-field/number-field-react-native.component.tsx"
import { OtpFieldReactNative } from "../../../packages/components/src/feature/otp-field/otp-field-react-native.component.tsx"
import { PopoverReactNative } from "../../../packages/components/src/feature/popover/popover-react-native.component.tsx"
import { PreviewCardReactNative } from "../../../packages/components/src/feature/preview-card/preview-card-react-native.component.tsx"
import { MeterReactNative } from "../../../packages/components/src/feature/progress/meter-react-native.component.tsx"
import { ProgressReactNative } from "../../../packages/components/src/feature/progress/progress-react-native.component.tsx"
import { RadioGroupReactNative } from "../../../packages/components/src/feature/radio-group/radio-group-react-native.component.tsx"
import { ScrollAreaReactNative } from "../../../packages/components/src/feature/scroll-area/scroll-area-react-native.component.tsx"
import { SelectReactNative } from "../../../packages/components/src/feature/select/select-react-native.component.tsx"
import { SeparatorReactNative } from "../../../packages/components/src/feature/separator/separator-react-native.component.tsx"
import { SliderReactNative } from "../../../packages/components/src/feature/slider/slider-react-native.component.tsx"
import { SortableListReactNative } from "../../../packages/components/src/feature/sortable-list/sortable-list-react-native.component.tsx"
import { SwitchReactNative } from "../../../packages/components/src/feature/switch/switch-react-native.component.tsx"
import { TabsReactNative } from "../../../packages/components/src/feature/tabs/tabs-react-native.component.tsx"
import { ToastReactNative } from "../../../packages/components/src/feature/toast/toast-react-native.component.tsx"
import { ToggleReactNative } from "../../../packages/components/src/feature/toggle/toggle-react-native.component.tsx"
import { ToggleGroupReactNative } from "../../../packages/components/src/feature/toggle/toggle-group-react-native.component.tsx"
import { ToolbarReactNative } from "../../../packages/components/src/feature/toolbar/toolbar-react-native.component.tsx"
import { TooltipReactNative } from "../../../packages/components/src/feature/tooltip/tooltip-react-native.component.tsx"
import { VirtualListReactNative } from "../../../packages/components/src/feature/virtual-list/virtual-list-react-native.component.tsx"
import { ButtonReactNative } from "../../../packages/components/src/platform/button/button-react-native.component.tsx"
import { TextReactNative } from "../../../packages/components/src/platform/text/text-react-native.component.tsx"
import { TextNative } from "../../../packages/components/src/platform/text/text-native.component.ts"
import { getChildSpecimens } from "../src/platform/platforms/platforms.pure.ts"
import type { PlatformEntry, Specimen } from "../src/platform/platforms/platforms.schema.ts"
import { collectVisibleLabels, entries } from "./platforms.fixture.ts"

vi.mock("react-native", async () => {
  const web = await vi.importActual<Record<string, unknown>>("react-native")
  const { createElement } = await import("react")
  const aria = (props: Record<string, unknown>) => {
    const { accessibilityState, accessibilityValue, ...rest } = props as {
      readonly accessibilityState?: Record<string, unknown>
      readonly accessibilityValue?: Record<string, unknown>
    }
    const state = Object.entries(accessibilityState ?? {}).map(([key, value]) => [`aria-${key}`, value])
    const value = Object.entries(accessibilityValue ?? {}).map(([key, value]) => [`aria-value${key}`, value])
    return { ...rest, ...Object.fromEntries([...state, ...value].filter(([, v]) => v !== undefined)) }
  }
  const wrap = (name: string) => (props: Record<string, unknown>) => createElement(web[name] as never, aria(props))
  return { ...web, View: wrap("View"), Text: wrap("Text"), Pressable: wrap("Pressable"), Image: wrap("Image") }
})

type Look = { readonly theme: typeof shadcn; readonly mode: string }
type Render = (look: Look, specimen: Specimen) => ReactNode

interface FabricNode {
  readonly viewName: string
  readonly props: Record<string, unknown>
  readonly children: Array<FabricNode>
}

interface Shape {
  readonly kind: string
  readonly attrs: Record<string, string>
  readonly style: Record<string, string>
  readonly children: Array<Shape | string>
}

const s = (specimen: Specimen) => specimen as never

const renderChildren = (look: Look, specimen: Specimen): ReactNode =>
  getChildSpecimens({ specimen }).map((child, index) => (
    <Fragment key={index}>{mapping[child.component]?.(look, child.props)}</Fragment>
  ))

const mapping: Record<string, Render> = {
  accordion: (look, p) => <AccordionReactNative look={look as never} {...s(p)} />,
  "alert-dialog": (look, p) => <AlertDialogReactNative look={look as never} {...s(p)} />,
  autocomplete: (look, p) => <AutocompleteReactNative look={look as never} {...s(p)} />,
  avatar: (look, p) => <AvatarReactNative look={look as never} {...s(p)} />,
  button: (look, p) => <ButtonReactNative look={look as never} {...s(p)} />,
  calendar: (look, p) => <CalendarReactNative look={look as never} {...s(p)} />,
  center: (look, p) => <CenterReactNative look={look as never} {...s(p)} />,
  "checkbox-group": (look, p) => <CheckboxGroupReactNative look={look as never} {...s(p)} />,
  checkbox: (look, p) => <CheckboxReactNative look={look as never} {...s(p)} />,
  "code-block": (look, p) => <CodeBlockReactNative look={look as never} {...s(p)} />,
  collapsible: (look, p) => <CollapsibleReactNative look={look as never} {...s(p)} />,
  combobox: (look, p) => <ComboboxReactNative look={look as never} {...s(p)} />,
  "context-menu": (look, p) => <ContextMenuReactNative look={look as never} {...s(p)} />,
  "date-field": (look, p) => <DateFieldReactNative look={look as never} {...s(p)} />,
  "date-picker": (look, p) => <DatePickerReactNative look={look as never} {...s(p)} />,
  dialog: (look, p) => <DialogReactNative look={look as never} {...s(p)} />,
  drawer: (look, p) => <DrawerReactNative look={look as never} {...s(p)} />,
  field: (look, p) => <FieldReactNative look={look as never} {...s(p)} />,
  fieldset: (look, p) => (
    <FieldsetReactNative look={look as never} {...s(p)}>
      {renderChildren(look, p)}
    </FieldsetReactNative>
  ),
  "file-drop": (look, p) => <FileDropReactNative look={look as never} {...s(p)} />,
  grid: (look, p) => <GridReactNative look={look as never} {...s(p)} />,
  layout: (look, p) => <LayoutReactNative look={look as never} {...s(p)} />,
  menu: (look, p) => <MenuReactNative look={look as never} {...s(p)} />,
  menubar: (look, p) => <MenubarReactNative look={look as never} {...s(p)} />,
  meter: (look, p) => <MeterReactNative look={look as never} {...s(p)} />,
  "navigation-menu": (look, p) => <NavigationMenuReactNative look={look as never} {...s(p)} />,
  "number-field": (look, p) => <NumberFieldReactNative look={look as never} {...s(p)} />,
  "otp-field": (look, p) => <OtpFieldReactNative look={look as never} {...s(p)} />,
  popover: (look, p) => (
    <PopoverReactNative look={look as never} {...s(p)}>
      {renderChildren(look, p)}
    </PopoverReactNative>
  ),
  "preview-card": (look, p) => <PreviewCardReactNative look={look as never} {...s(p)} />,
  progress: (look, p) => <ProgressReactNative look={look as never} {...s(p)} />,
  "radio-group": (look, p) => <RadioGroupReactNative look={look as never} {...s(p)} />,
  "range-calendar": (look, p) => <RangeCalendarReactNative look={look as never} {...s(p)} />,
  "scroll-area": (look, p) => <ScrollAreaReactNative look={look as never} {...s(p)} />,
  section: (look, p) => <SectionReactNative look={look as never} {...s(p)} />,
  select: (look, p) => <SelectReactNative look={look as never} {...s(p)} />,
  separator: (look, p) => <SeparatorReactNative look={look as never} {...s(p)} />,
  slider: (look, p) => <SliderReactNative look={look as never} {...s(p)} />,
  "sortable-list": (look, p) => <SortableListReactNative look={look as never} {...s(p)} />,
  stack: (look, p) => <StackReactNative look={look as never} {...s(p)} />,
  switch: (look, p) => <SwitchReactNative look={look as never} {...s(p)} />,
  tabs: (look, p) => <TabsReactNative look={look as never} {...s(p)} />,
  toast: (look, p) => <ToastReactNative look={look as never} {...s(p)} />,
  "toggle-group": (look, p) => <ToggleGroupReactNative look={look as never} {...s(p)} />,
  toggle: (look, p) => <ToggleReactNative look={look as never} {...s(p)} />,
  toolbar: (look, p) => <ToolbarReactNative look={look as never} {...s(p)} />,
  tooltip: (look, p) => <TooltipReactNative look={look as never} {...s(p)} />,
  "virtual-list": (look, p) => <VirtualListReactNative look={look as never} {...s(p)} />
}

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

const makeSpecimen = (entry: PlatformEntry, look: Look, specimen: Specimen) =>
  Native.component({
    name: "Specimen",
    model: Schema.Struct({}),
    message: UiSchema.TaggedEnum({ Noop: {} })
  }).make({
    init: () => ({}),
    update: { Noop: ($) => $.model },
    view: (h) => h.view.children(entry.native?.render(h as never, look, specimen) as ReturnType<typeof h.view.children>)
  })

const renderOnFabric = (entry: PlatformEntry, look: Look, specimen: Specimen) =>
  Effect.gen(function* () {
    const committed: Array<ReadonlyArray<FabricNode>> = []
    const device: Native.Device = {
      os: "ios",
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
      Renderer.mount(makeSpecimen(entry, look, specimen) as never, {} as never, made.root),
      services as never
    )
    yield* Effect.sleep(5)
    return committed[committed.length - 1]?.[0]?.children ?? []
  })

const propKeys = new Set([
  "role",
  "accessibilityLabel",
  "accessibilityHint",
  "accessibilityState",
  "accessibilityValue",
  "accessible",
  "numberOfLines",
  "ellipsizeMode",
  "source"
])

const ignoredKeys = new Set(["focusable", "collapsable", "hitSlop"])

const mapFabricToReact = (node: FabricNode, index: number): ReactNode => {
  const entries = Object.entries(node.props).filter(([key]) => !ignoredKeys.has(key) && !/^on[A-Z]/.test(key))
  const props = Object.fromEntries(entries.filter(([key]) => propKeys.has(key)))
  const style = Object.fromEntries(entries.filter(([key]) => !propKeys.has(key)))
  const children = node.children.map(mapFabricToReact)
  return Match.value(node.viewName).pipe(
    Match.when("RCTRawText", () => String(node.props["text"])),
    Match.when(
      (name) => name === "RCTText" || name === "RCTVirtualText",
      () => (
        <RN.Text key={index} {...props} style={style}>
          {children}
        </RN.Text>
      )
    ),
    Match.when("RCTImageView", () => <RN.Image key={index} {...props} style={style} />),
    Match.orElse(() => (
      <RN.View key={index} {...props} style={style}>
        {children}
      </RN.View>
    ))
  )
}

const tokenPattern = /<!--.*?-->|<(\/?)([a-zA-Z0-9-]+)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>|[^<]+/gs
const attrPattern = /([^\s=]+)(?:="([^"]*)")?/g
const voidTags = new Set(["img", "input", "br", "hr", "meta", "link"])
const keptAttrs = /^(role|aria-.*|dir)$/

const decode = (text: string) =>
  text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")

const parseStyle = (css: string): Record<string, string> =>
  Object.fromEntries(
    css
      .split(";")
      .filter((part) => part.includes(":"))
      .map((part) => [part.slice(0, part.indexOf(":")).trim(), part.slice(part.indexOf(":") + 1).trim()])
      .toSorted(([a], [b]) => (a ?? "").localeCompare(b ?? ""))
  )

const parseHtml = (html: string): Array<Shape | string> => {
  const root: Shape = { kind: "root", attrs: {}, style: {}, children: [] }
  const stack: Array<Shape> = [root]
  for (const match of html.matchAll(tokenPattern)) {
    const [token, closing, tag, rawAttrs, selfClosing] = match
    const top = stack[stack.length - 1]!
    if (token.startsWith("<!--")) continue
    if (tag === undefined) {
      top.children.push(decode(token))
      continue
    }
    if (closing === "/") {
      stack.pop()
      continue
    }
    const attrs = Object.fromEntries(
      [...(rawAttrs ?? "").matchAll(attrPattern)].map(([, name, value]) => [name!, decode(value ?? "")])
    )
    const shape: Shape = {
      kind: Match.value((attrs["class"] ?? "").includes("css-text")).pipe(
        Match.when(true, () => "text"),
        Match.orElse(() => "view")
      ),
      attrs: Object.fromEntries(Object.entries(attrs).filter(([name]) => keptAttrs.test(name))),
      style: parseStyle(attrs["style"] ?? ""),
      children: []
    }
    top.children.push(shape)
    if (selfClosing !== "/" && !voidTags.has(tag)) stack.push(shape)
  }
  return root.children
}

const mergeText = (children: ReadonlyArray<Shape | string>): Array<Shape | string> =>
  children.reduce<Array<Shape | string>>((out, child) => {
    const last = out[out.length - 1]
    if (typeof child === "string" && typeof last === "string") return [...out.slice(0, -1), last + child]
    if (typeof child === "string") return [...out, child]
    return [...out, { ...child, children: mergeText(child.children) }]
  }, [])

const toShapes = (node: ReactNode) => mergeText(parseHtml(renderToString(<>{node}</>)))

const toLines = (shapes: ReadonlyArray<Shape | string>, depth = 0): ReadonlyArray<string> =>
  shapes.flatMap((shape) =>
    Match.value(shape).pipe(
      Match.when(Match.string, (text) => [`${"  ".repeat(depth)}${JSON.stringify(text)}`]),
      Match.orElse((element) => [
        `${"  ".repeat(depth)}${element.kind} ${JSON.stringify(element.attrs)} ${JSON.stringify(element.style)}`,
        ...toLines(element.children, depth + 1)
      ])
    )
  )

const collectTexts = (shapes: ReadonlyArray<Shape | string>): ReadonlyArray<string> =>
  shapes.flatMap((shape) =>
    Match.value(shape).pipe(
      Match.when(Match.string, (text) => [text]),
      Match.orElse((element) => collectTexts(element.children))
    )
  )

const nativeModules = import.meta.glob<Record<string, unknown>>(
  "../../../packages/components/src/*/*/*-native.component.ts",
  { eager: true }
)
const reactNativeModules = import.meta.glob<Record<string, unknown>>(
  "../../../packages/components/src/*/*/*-react-native.component.tsx",
  { eager: true }
)
const nativeNames = new Set(Object.values(nativeModules).flatMap((module) => Object.keys(module)))

const rows = entries.filter(({ entry }) => nativeNames.has(entry.native?.component ?? ""))

const looks: ReadonlyArray<Look> = [
  { theme: shadcn, mode: "light" },
  { theme: shadcn, mode: "dark" }
]

const textSpecimens: ReadonlyArray<Specimen> = [
  { children: "Body copy" },
  { children: "Heading", weight: "semibold", size: "3" },
  { children: "Hint", size: "1", tone: "muted" },
  { children: "A long line that truncates", truncate: true }
]

describe("React Native components match the Effect UI native components", () => {
  it("maps every catalog component", () => {
    // Arrange
    const ids = rows.map(({ id }) => id)
    // Act
    const missing = ids.filter((id) => mapping[id] === undefined)
    // Assert
    assert.deepStrictEqual(missing, [])
  })

  it.live("tells apart a different style and keeps the accessibility state", () =>
    Effect.gen(function* () {
      // Arrange
      const look = looks[0]!
      const entry = rows.find(({ id }) => id === "checkbox")!.entry
      const fabric = yield* renderOnFabric(entry, look, { label: "Remember me", checked: true })
      const expected = toLines(toShapes(fabric.map(mapFabricToReact)))
      // Act
      const other = toLines(toShapes(<CheckboxReactNative look={look as never} label="Remember me" checked={false} />))
      // Assert
      assert.notDeepEqual(other, expected)
      assert.include(expected[0], `"aria-checked":"true"`)
    }).pipe(Effect.scoped)
  )

  it("has a React Native file for every Effect UI native component, with the same export names", () => {
    // Arrange
    const expected = Object.entries(nativeModules).flatMap(([path, module]) =>
      Object.keys(module)
        .filter((name) => name.endsWith("Native"))
        .map((name) => `${path.replace(/-native\.component\.ts$/, "")} ${name.replace(/Native$/, "ReactNative")}`)
    )
    // Act
    const actual = Object.entries(reactNativeModules).flatMap(([path, module]) =>
      Object.keys(module)
        .filter((name) => name.endsWith("ReactNative"))
        .map((name) => `${path.replace(/-react-native\.component\.tsx$/, "")} ${name}`)
    )
    // Assert
    assert.deepStrictEqual(actual.toSorted(), expected.toSorted())
  })

  for (const look of looks) {
    for (const props of textSpecimens) {
      it.live(`text ${JSON.stringify(props)} (${look.mode}) draws the same text`, () =>
        Effect.gen(function* () {
          // Arrange
          const entry: PlatformEntry = {
            recipe: "text",
            layout: "column",
            showcase: [props],
            native: {
              component: "TextNative",
              module: "text-native",
              render: (h, l, p) => TextNative(h, l as never, p as never)
            }
          }
          const fabric = yield* renderOnFabric(entry, look, props)
          // Act
          const actual = toShapes(<TextReactNative look={look as never} {...s(props)} />)
          // Assert
          assert.deepStrictEqual(toLines(actual), toLines(toShapes(fabric.map(mapFabricToReact))))
        }).pipe(Effect.scoped)
      )
    }
  }

  for (const { id, entry } of rows) {
    for (const look of looks) {
      entry.showcase.forEach((specimen, index) => {
        it.live(`${id} #${index} (${look.mode}) draws the same views, styles and text`, () =>
          Effect.gen(function* () {
            // Arrange
            const render = mapping[id]
            assert.isDefined(render, `${id} has no React Native mapping`)
            const fabric = yield* renderOnFabric(entry, look, specimen)
            const expected = toShapes(fabric.map(mapFabricToReact))
            // Act
            const actual = toShapes(render?.(look, specimen))
            // Assert
            const texts = collectTexts(actual).join(" ").replace(/\s+/g, " ")
            const shown = collectTexts(expected).join(" ").replace(/\s+/g, " ")
            const labels = collectVisibleLabels(specimen).map((label) => label.replace(/\s+/g, " "))
            for (const label of labels.filter((text) => shown.includes(text))) {
              assert.include(texts, label, `${id}: "${label}" is not on screen`)
            }
            assert.deepStrictEqual(collectTexts(actual), collectTexts(expected))
            assert.deepStrictEqual(toLines(actual), toLines(expected))
          }).pipe(Effect.scoped)
        )
      })
    }
  }
})
