import { readFileSync } from "node:fs"
import { assert, describe, it } from "@effect/vitest"
import { testRender } from "@opentui/react/test-utils"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { createElement, Fragment, type FunctionComponent, type ReactNode } from "react"
import { AccordionReactTui } from "../../../packages/components/src/feature/accordion/accordion-react-tui.component.tsx"
import { AvatarReactTui } from "../../../packages/components/src/feature/avatar/avatar-react-tui.component.tsx"
import { CheckboxGroupReactTui } from "../../../packages/components/src/feature/checkbox/checkbox-group-react-tui.component.tsx"
import { CheckboxReactTui } from "../../../packages/components/src/feature/checkbox/checkbox-react-tui.component.tsx"
import { CodeBlockReactTui } from "../../../packages/components/src/feature/code-block/code-block-react-tui.component.tsx"
import { CollapsibleReactTui } from "../../../packages/components/src/feature/collapsible/collapsible-react-tui.component.tsx"
import { AutocompleteReactTui } from "../../../packages/components/src/feature/combobox/autocomplete-react-tui.component.tsx"
import { ComboboxReactTui } from "../../../packages/components/src/feature/combobox/combobox-react-tui.component.tsx"
import { CalendarReactTui } from "../../../packages/components/src/feature/date/calendar-react-tui.component.tsx"
import { DateFieldReactTui } from "../../../packages/components/src/feature/date/date-field-react-tui.component.tsx"
import { DatePickerReactTui } from "../../../packages/components/src/feature/date/date-picker-react-tui.component.tsx"
import { RangeCalendarReactTui } from "../../../packages/components/src/feature/date/range-calendar-react-tui.component.tsx"
import { AlertDialogReactTui } from "../../../packages/components/src/feature/dialog/alert-dialog-react-tui.component.tsx"
import { DialogReactTui } from "../../../packages/components/src/feature/dialog/dialog-react-tui.component.tsx"
import { DrawerReactTui } from "../../../packages/components/src/feature/drawer/drawer-react-tui.component.tsx"
import { FieldReactTui } from "../../../packages/components/src/feature/field/field-react-tui.component.tsx"
import { FieldsetReactTui } from "../../../packages/components/src/feature/fieldset/fieldset-react-tui.component.tsx"
import { FileDropReactTui } from "../../../packages/components/src/feature/file-drop/file-drop-react-tui.component.tsx"
import { CenterReactTui } from "../../../packages/components/src/feature/layout/center-react-tui.component.tsx"
import { GridReactTui } from "../../../packages/components/src/feature/layout/grid-react-tui.component.tsx"
import { LayoutReactTui } from "../../../packages/components/src/feature/layout/layout-react-tui.component.tsx"
import { SectionReactTui } from "../../../packages/components/src/feature/layout/section-react-tui.component.tsx"
import { StackReactTui } from "../../../packages/components/src/feature/layout/stack-react-tui.component.tsx"
import { ContextMenuReactTui } from "../../../packages/components/src/feature/menu/context-menu-react-tui.component.tsx"
import { MenuReactTui } from "../../../packages/components/src/feature/menu/menu-react-tui.component.tsx"
import { MenubarReactTui } from "../../../packages/components/src/feature/menu/menubar-react-tui.component.tsx"
import { NavigationMenuReactTui } from "../../../packages/components/src/feature/navigation-menu/navigation-menu-react-tui.component.tsx"
import { NumberFieldReactTui } from "../../../packages/components/src/feature/number-field/number-field-react-tui.component.tsx"
import { OtpFieldReactTui } from "../../../packages/components/src/feature/otp-field/otp-field-react-tui.component.tsx"
import { PopoverReactTui } from "../../../packages/components/src/feature/popover/popover-react-tui.component.tsx"
import { PreviewCardReactTui } from "../../../packages/components/src/feature/preview-card/preview-card-react-tui.component.tsx"
import { MeterReactTui } from "../../../packages/components/src/feature/progress/meter-react-tui.component.tsx"
import { ProgressReactTui } from "../../../packages/components/src/feature/progress/progress-react-tui.component.tsx"
import { RadioGroupReactTui } from "../../../packages/components/src/feature/radio-group/radio-group-react-tui.component.tsx"
import { ScrollAreaReactTui } from "../../../packages/components/src/feature/scroll-area/scroll-area-react-tui.component.tsx"
import { SelectReactTui } from "../../../packages/components/src/feature/select/select-react-tui.component.tsx"
import { SeparatorReactTui } from "../../../packages/components/src/feature/separator/separator-react-tui.component.tsx"
import { SliderReactTui } from "../../../packages/components/src/feature/slider/slider-react-tui.component.tsx"
import { SortableListReactTui } from "../../../packages/components/src/feature/sortable-list/sortable-list-react-tui.component.tsx"
import { SwitchReactTui } from "../../../packages/components/src/feature/switch/switch-react-tui.component.tsx"
import { TabsReactTui } from "../../../packages/components/src/feature/tabs/tabs-react-tui.component.tsx"
import { ToastReactTui } from "../../../packages/components/src/feature/toast/toast-react-tui.component.tsx"
import { ToggleGroupReactTui } from "../../../packages/components/src/feature/toggle/toggle-group-react-tui.component.tsx"
import { ToggleReactTui } from "../../../packages/components/src/feature/toggle/toggle-react-tui.component.tsx"
import { ToolbarReactTui } from "../../../packages/components/src/feature/toolbar/toolbar-react-tui.component.tsx"
import { TooltipReactTui } from "../../../packages/components/src/feature/tooltip/tooltip-react-tui.component.tsx"
import { VirtualListReactTui } from "../../../packages/components/src/feature/virtual-list/virtual-list-react-tui.component.tsx"
import { ButtonReactTui } from "../../../packages/components/src/platform/button/button-react-tui.component.tsx"
import { TuiBox } from "../../../packages/components/src/platform/opentui-react/opentui-react.component.tsx"
import { getChildSpecimens } from "../src/platform/platforms/platforms.pure.ts"
import type { Specimen } from "../src/platform/platforms/platforms.schema.ts"
import { entries } from "./platforms.fixture.ts"

const look = { theme: shadcnTui, mode: "dark" } as const

const screens = [
  "checkout",
  "dashboard",
  "file-explorer",
  "inbox",
  "kanban",
  "login",
  "product-gallery",
  "settings",
  "settings-dialog",
  "wizard"
]

const components: Readonly<Record<string, unknown>> = {
  accordion: AccordionReactTui,
  "alert-dialog": AlertDialogReactTui,
  autocomplete: AutocompleteReactTui,
  avatar: AvatarReactTui,
  button: ButtonReactTui,
  calendar: CalendarReactTui,
  center: CenterReactTui,
  "checkbox-group": CheckboxGroupReactTui,
  checkbox: CheckboxReactTui,
  "code-block": CodeBlockReactTui,
  collapsible: CollapsibleReactTui,
  combobox: ComboboxReactTui,
  "context-menu": ContextMenuReactTui,
  "date-field": DateFieldReactTui,
  "date-picker": DatePickerReactTui,
  dialog: DialogReactTui,
  drawer: DrawerReactTui,
  field: FieldReactTui,
  fieldset: FieldsetReactTui,
  "file-drop": FileDropReactTui,
  grid: GridReactTui,
  layout: LayoutReactTui,
  menu: MenuReactTui,
  menubar: MenubarReactTui,
  meter: MeterReactTui,
  "navigation-menu": NavigationMenuReactTui,
  "number-field": NumberFieldReactTui,
  "otp-field": OtpFieldReactTui,
  popover: PopoverReactTui,
  "preview-card": PreviewCardReactTui,
  progress: ProgressReactTui,
  "radio-group": RadioGroupReactTui,
  "range-calendar": RangeCalendarReactTui,
  "scroll-area": ScrollAreaReactTui,
  section: SectionReactTui,
  select: SelectReactTui,
  separator: SeparatorReactTui,
  slider: SliderReactTui,
  "sortable-list": SortableListReactTui,
  stack: StackReactTui,
  switch: SwitchReactTui,
  tabs: TabsReactTui,
  toast: ToastReactTui,
  "toggle-group": ToggleGroupReactTui,
  toggle: ToggleReactTui,
  toolbar: ToolbarReactTui,
  tooltip: TooltipReactTui,
  "virtual-list": VirtualListReactTui
}

const renderSpecimen = (id: string, specimen: Specimen): ReactNode =>
  createElement(components[id] as FunctionComponent<Specimen>, {
    ...specimen,
    look,
    children: getChildSpecimens({ specimen }).map((child, index) => (
      <Fragment key={index}>{renderSpecimen(child.component, child.props)}</Fragment>
    ))
  })

const trimFrame = (frame: string) =>
  `${frame
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trimEnd()}\n`

const rows = entries.filter(({ id }) => !screens.includes(id))

describe("React terminal components on the real OpenTUI renderer", () => {
  it("has a React renderer for every terminal component in the catalog", () => {
    // Arrange
    const ids = rows.map(({ id }) => id)
    // Act
    const missing = ids.filter((id) => components[id] === undefined)
    // Assert
    assert.deepStrictEqual(missing, [])
  })

  for (const { id, entry } of rows) {
    it(`${id} draws the same frame as its Effect UI version`, async () => {
      // Arrange
      const golden = readFileSync(new URL(`./__frames__/${id}.txt`, import.meta.url), "utf8")
      const setup = await testRender(
        <TuiBox
          style={{
            flexDirection: entry.layout,
            flexWrap: "wrap",
            alignItems: "flex-start",
            columnGap: 2,
            rowGap: 1,
            paddingX: 2,
            paddingY: 1
          }}
        >
          {entry.showcase.map((specimen, index) => (
            <Fragment key={index}>{renderSpecimen(id, specimen)}</Fragment>
          ))}
        </TuiBox>,
        { width: 80, height: 48 }
      )
      // Act
      await setup.renderOnce()
      const frame = trimFrame(setup.captureCharFrame())
      setup.renderer.destroy()
      // Assert
      assert.strictEqual(frame, golden)
    }, 30_000)
  }
})
