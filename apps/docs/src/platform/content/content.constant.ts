import contract from "../../../../../packages/components/src/platform/token/contract.token.ts?raw"
import astryxTheme from "../../../../../packages/themes/astryx/src/astryx.theme.ts?raw"
import anthropicTheme from "../../../../../packages/themes/anthropic/src/anthropic.theme.ts?raw"
import linearTheme from "../../../../../packages/themes/linear/src/linear.theme.ts?raw"
import notionTheme from "../../../../../packages/themes/notion/src/notion.theme.ts?raw"
import posthogTheme from "../../../../../packages/themes/posthog/src/posthog.theme.ts?raw"
import whopTheme from "../../../../../packages/themes/whop/src/whop.theme.ts?raw"
import clayTheme from "../../../../../packages/themes/clay/src/clay.theme.ts?raw"
import hqTheme from "../../../../../packages/themes/hq/src/hq.theme.ts?raw"
import stripeTheme from "../../../../../packages/themes/stripe/src/stripe.theme.ts?raw"
import granolaTheme from "../../../../../packages/themes/granola/src/granola.theme.ts?raw"
import lovableTheme from "../../../../../packages/themes/lovable/src/lovable.theme.ts?raw"
import mercuryTheme from "../../../../../packages/themes/mercury/src/mercury.theme.ts?raw"
import rampTheme from "../../../../../packages/themes/ramp/src/ramp.theme.ts?raw"
import grokTheme from "../../../../../packages/themes/grok/src/grok.theme.ts?raw"
import wisprFlowTheme from "../../../../../packages/themes/wispr-flow/src/wispr-flow.theme.ts?raw"
import shadcnTheme from "../../../../../packages/themes/shadcn/src/shadcn.theme.ts?raw"
import { Array, Match, Option, Order } from "effect"
import { type ComponentId, ComponentIdSchema } from "./component.schema.ts"
import type { Page } from "./content.schema.ts"
import { type ComponentGroup, ComponentGroupSchema } from "./system.schema.ts"

const recipes = import.meta.glob<string>("../../../../../packages/components/src/*/*/*.component.recipe{,.web}.ts", {
  eager: true,
  query: "?raw",
  import: "default"
})

const looms = import.meta.glob<string>("../../../../../packages/components/src/*/*/*.loom.ts", {
  eager: true,
  query: "?raw",
  import: "default"
})

const reactSources = import.meta.glob<string>(
  "../../../../../packages/components/src/*/*/*-react{,-tui,-native}.{component,loom}.tsx",
  { eager: true, query: "?raw", import: "default" }
)

const getReactFields = (base: string): Pick<Page, "react" | "reactTui" | "reactNative" | "reactLoom"> =>
  Object.fromEntries(
    Array.getSomes(
      Array.map(
        [
          ["react", `${base}-react.component.tsx`],
          ["reactTui", `${base}-react-tui.component.tsx`],
          ["reactNative", `${base}-react-native.component.tsx`],
          ["reactLoom", `${base}-react.loom.tsx`]
        ] as const,
        ([key, file]) =>
          Option.map(
            Option.fromNullishOr(reactSources[`../../../../../${file}`]),
            (source) => [key, { file, source }] as const
          )
      )
    )
  )

const componentPages: {
  readonly [Id in ComponentId]: {
    readonly title: string
    readonly kit: string
    readonly lead: string
    readonly source?: string
  }
} = {
  button: {
    title: "Button",
    source: "platform/button/button",
    kit: "Button",
    lead: "A button with tones and sizes. Loading keeps it focusable and marks it busy."
  },
  field: {
    title: "Field & Input",
    kit: "Field",
    lead: "A text input with its label, description and error, wired for accessibility. Input is the bare control."
  },
  checkbox: {
    title: "Checkbox",
    kit: "Checkbox",
    lead: "A checkbox, including the indeterminate state."
  },
  switch: {
    title: "Switch",
    kit: "Switch",
    lead: "An on/off control."
  },
  "radio-group": {
    title: "Radio Group",
    kit: "RadioGroup",
    lead: "One choice from a list. Arrow keys move and pick."
  },
  select: {
    title: "Select",
    kit: "Select",
    lead: "A list of options under its trigger. It reports only the picked value."
  },
  slider: {
    title: "Slider",
    kit: "Slider",
    lead: "A range input with a draggable thumb."
  },
  "number-field": {
    title: "Number Field",
    kit: "NumberField",
    lead: "A number input with steppers, arrow keys, wheel and a scrubbable label."
  },
  "otp-field": {
    title: "OTP Field",
    kit: "OTPField",
    lead: "One-time code slots. Paste fills them all."
  },
  fieldset: {
    title: "Fieldset",
    kit: "Fieldset",
    lead: "Groups fields under a legend. Disabling it disables every field inside."
  },
  form: {
    title: "Form",
    kit: "Form",
    lead: "Hands you its entries on submit and focuses the first invalid field. Validation stays yours."
  },
  "checkbox-group": {
    title: "Checkbox Group",
    kit: "CheckboxGroup",
    source: "feature/checkbox/checkbox-group",
    lead: "Checkboxes sharing one value list, with an optional parent that ticks them all."
  },
  "toggle-group": {
    title: "Toggle Group",
    kit: "ToggleGroup",
    source: "feature/toggle/toggle-group",
    lead: "Toggles with one tab stop. Single or multiple selection."
  },
  progress: {
    title: "Progress",
    kit: "Progress",
    lead: "How far a task has got. Pass null for indeterminate."
  },
  meter: {
    title: "Meter",
    kit: "Meter",
    source: "feature/progress/progress",
    lead: "A measurement in a known range, like storage used."
  },
  "preview-card": {
    title: "Preview Card",
    kit: "PreviewCard",
    lead: "A card that opens on hovering or focusing a link."
  },
  combobox: {
    title: "Combobox",
    kit: "Combobox",
    lead: "A text input that filters a list and picks one value."
  },
  autocomplete: {
    title: "Autocomplete",
    kit: "Autocomplete",
    source: "feature/combobox/combobox",
    lead: "Free text with suggestions."
  },
  "date-field": {
    title: "Date Field",
    kit: "DateField",
    source: "feature/date/date-field",
    lead: "A typed date input in the locale's pattern."
  },
  "date-picker": {
    title: "Date Picker",
    kit: "DatePicker",
    source: "feature/date/date-field",
    lead: "A date field with a calendar popup."
  },
  calendar: {
    title: "Calendar",
    kit: "Calendar",
    source: "feature/date/calendar",
    lead: "A month grid for picking one day."
  },
  "range-calendar": {
    title: "Range Calendar",
    kit: "RangeCalendar",
    source: "feature/date/calendar",
    lead: "Pick a start and an end day."
  },
  "file-drop": {
    title: "File Drop",
    kit: "FileDrop",
    lead: "A drop zone for files, with a real button for keyboard users."
  },
  "context-menu": {
    title: "Context Menu",
    kit: "ContextMenu",
    source: "feature/menu/context-menu",
    lead: "A menu that opens on right-click or long-press."
  },
  menubar: {
    title: "Menubar",
    kit: "Menubar",
    source: "feature/menu/menubar",
    lead: "A row of menus, like an app's menu bar."
  },
  "sortable-list": {
    title: "Sortable List",
    kit: "SortableList",
    lead: "Reorder rows by dragging the handle or with the keyboard. Each step is announced."
  },
  "virtual-list": {
    title: "Virtual List",
    kit: "VirtualList",
    lead: "Only the rows in view are rendered. A thousand rows scroll like ten."
  },
  center: {
    title: "Center",
    kit: "Center",
    source: "feature/layout/center",
    lead: "Centres its children, with an optional max width."
  },
  grid: {
    title: "Grid",
    kit: "Grid",
    source: "feature/layout/grid",
    lead: "A grid with a fixed column count and token gaps. Collapses on narrow screens."
  },
  layout: {
    title: "Layout",
    kit: "Layout",
    source: "feature/layout/layout",
    lead: "The app shell: header, side panels, content and footer."
  },
  section: {
    title: "Section",
    kit: "Section",
    source: "feature/layout/section",
    lead: "A surface with padding: base, card or muted."
  },
  stack: {
    title: "Stack",
    kit: "Stack",
    source: "feature/layout/stack",
    lead: "A row or column with token gaps, alignment and wrapping."
  },
  toggle: {
    title: "Toggle",
    kit: "Toggle",
    lead: "A button that stays pressed, for toolbars and formatting."
  },
  dialog: {
    title: "Dialog",
    kit: "Dialog",
    lead: "A modal window. It traps focus and returns it on close."
  },
  "alert-dialog": {
    title: "Alert Dialog",
    kit: "Dialog",
    source: "feature/dialog/dialog",
    lead: "Asks before something destructive. Cancel has focus first."
  },
  drawer: {
    title: "Drawer",
    kit: "Drawer",
    lead: "A panel that slides in from an edge and swipes away."
  },
  popover: {
    title: "Popover",
    kit: "Popover",
    lead: "Rich content anchored to a trigger. The page stays usable."
  },
  tooltip: {
    title: "Tooltip",
    kit: "Tooltip",
    lead: "A short label on hover or focus. Never the only copy of anything."
  },
  menu: {
    title: "Menu",
    kit: "Menu",
    lead: "A list of actions behind a button."
  },
  toast: {
    title: "Toast",
    kit: "Toast",
    lead: "Short notices stacked in a corner. Mount one Toaster near the root."
  },
  tabs: {
    title: "Tabs",
    kit: "Tabs",
    lead: "Panels behind a row of tabs."
  },
  accordion: {
    title: "Accordion",
    kit: "Accordion",
    lead: "Stacked sections that open one at a time, or several."
  },
  "file-tree": {
    title: "File Tree",
    kit: "FileTree",
    lead: "Folders that open and close, and files you can pick. Each row can carry a short tag."
  },
  collapsible: {
    title: "Collapsible",
    kit: "Collapsible",
    lead: "One section that shows and hides."
  },
  separator: {
    title: "Separator",
    kit: "Separator",
    lead: "A thin rule between groups."
  },
  "scroll-area": {
    title: "Scroll Area",
    kit: "ScrollArea",
    lead: "Scrolling with a slim scrollbar that shows while you scroll or hover."
  },
  toolbar: {
    title: "Toolbar",
    kit: "Toolbar",
    lead: "A row of controls with one tab stop."
  },
  "navigation-menu": {
    title: "Navigation Menu",
    kit: "NavigationMenu",
    lead: "Site navigation that marks the current page."
  },
  avatar: {
    title: "Avatar",
    kit: "Avatar",
    lead: "A picture, with initials until it loads."
  },
  "code-block": {
    title: "Code Block",
    kit: "CodeBlock",
    lead: "Code with a title, copy button, line numbers and line highlights."
  }
}

const componentGroups: { readonly [Id in ComponentId]: ComponentGroup } = {
  button: "Actions",
  toggle: "Actions",
  "toggle-group": "Actions",
  toolbar: "Actions",
  field: "Forms",
  fieldset: "Forms",
  form: "Forms",
  checkbox: "Forms",
  "checkbox-group": "Forms",
  "radio-group": "Forms",
  switch: "Forms",
  select: "Forms",
  combobox: "Forms",
  autocomplete: "Forms",
  slider: "Forms",
  "number-field": "Forms",
  "otp-field": "Forms",
  "file-drop": "Forms",
  "date-field": "Dates",
  "date-picker": "Dates",
  calendar: "Dates",
  "range-calendar": "Dates",
  dialog: "Overlays",
  "alert-dialog": "Overlays",
  drawer: "Overlays",
  popover: "Overlays",
  tooltip: "Overlays",
  "preview-card": "Overlays",
  menu: "Overlays",
  "context-menu": "Overlays",
  menubar: "Overlays",
  toast: "Overlays",
  tabs: "Navigation",
  accordion: "Navigation",
  collapsible: "Navigation",
  "file-tree": "Navigation",
  "navigation-menu": "Navigation",
  avatar: "Data",
  "code-block": "Data",
  progress: "Data",
  meter: "Data",
  "sortable-list": "Data",
  "virtual-list": "Data",
  center: "Layout",
  grid: "Layout",
  layout: "Layout",
  section: "Layout",
  stack: "Layout",
  separator: "Layout",
  "scroll-area": "Layout"
}

const getComponentPage = (id: ComponentId): Page => {
  const base = `packages/components/src/${componentPages[id].source ?? `feature/${id}/${id}`}`
  const recipeFile = `${base}.component.recipe.ts`
  const webRecipeFile = `${base}.component.recipe.web.ts`
  const webRecipe = recipes[`../../../../../${webRecipeFile}`] as string | undefined
  const loomFile = `${base}.loom.ts`
  const loom = looms[`../../../../../${loomFile}`] as string | undefined
  return {
    id,
    area: "Components",
    section: componentGroups[id],
    ...componentPages[id],
    recipe: recipes[`../../../../../${recipeFile}`] ?? "",
    recipeFile,
    ...Match.value(webRecipe).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((source) => ({ webRecipe: source, webRecipeFile }))
    ),
    ...Match.value(loom).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse((source) => ({ loom: source, loomFile }))
    ),
    ...getReactFields(base)
  }
}

const template = (id: string, title: string, lead: string): Page => ({
  id,
  area: "Templates",
  section: "Templates",
  title,
  lead
})

export const pages: ReadonlyArray<Page> = [
  {
    id: "introduction",
    area: "Guide",
    section: "Start",
    title: "Introduction",
    lead: "49 components you copy into your app. Each is one recipe that renders on the web, in a terminal, and on iOS and Android. Swap the theme and everything follows."
  },
  {
    id: "get-started",
    area: "Guide",
    section: "Start",
    title: "Get started",
    lead: "From an empty folder to a running app: install, add components, make a theme, render."
  },
  {
    id: "theming",
    area: "Guide",
    section: "Concepts",
    title: "Theming",
    lead: "Pick a theme, tune it in the Theme panel, and copy the result into your app."
  },
  {
    id: "tokens",
    area: "Guide",
    section: "Concepts",
    title: "Tokens",
    lead: "Every token, with its value in your current theme and mode."
  },
  {
    id: "llms",
    area: "Guide",
    section: "Tooling",
    title: "LLMs",
    lead: "Every page as Markdown, plus llms.txt and llms-full.txt, for coding agents."
  },
  ...Array.sort(
    ComponentIdSchema.literals.map(getComponentPage),
    Order.combine(
      Order.mapInput(Order.Number, (page: Page) =>
        ComponentGroupSchema.literals.indexOf(page.section as ComponentGroup)
      ),
      Order.mapInput(Order.String, (page: Page) => page.title)
    )
  ),
  template(
    "checkout",
    "Checkout",
    "A checkout form beside a live order summary. Change a quantity or the shipping and the total follows."
  ),
  template("dashboard", "Dashboard", "Stat tiles, goal meters, a tabbed activity feed and a range picker."),
  template(
    "file-explorer",
    "File explorer",
    "Drill through folders column by column, climb back with breadcrumbs, and see a file's details."
  ),
  template("wizard", "Form wizard", "A stepper that validates each step, keeps what you typed, and ends in a review."),
  template("inbox", "Inbox", "A searchable message list beside a reading pane: read, archive or reply."),
  template(
    "kanban",
    "Kanban board",
    "Lanes of Sortable Lists. Drag a card or use the keyboard, and move it between lanes from its menu."
  ),
  template("login", "Login", "A sign-in card with validation, remember me and provider buttons."),
  template(
    "product-gallery",
    "Product gallery",
    "Product cards with search, filters, sorting, a cart count and an empty state."
  ),
  template(
    "settings",
    "Settings",
    "Account settings in tabs: profile, notifications and appearance, with a save toast."
  ),
  template(
    "settings-dialog",
    "Settings dialog",
    "Preferences in a wide modal: a searchable section list beside the section's settings."
  ),
  {
    id: "platforms",
    system: "platforms",
    area: "Platforms",
    section: "Platforms",
    title: "Overview",
    lead: "One recipe, every platform. Each engine adds a small override for what only it can do."
  },
  {
    id: "platforms-web",
    system: "web",
    area: "Platforms",
    section: "Platforms",
    title: "Web",
    lead: "Static CSS at build time. At runtime, props only pick class names."
  },
  {
    id: "platforms-terminal",
    system: "terminal",
    area: "Platforms",
    section: "Platforms",
    title: "Terminal",
    lead: "The same recipes in a terminal, through OpenTUI. Use the -tui components, or resolve any recipe with getTuiStyles."
  },
  {
    id: "platforms-native",
    system: "native",
    area: "Platforms",
    section: "Platforms",
    title: "iOS & Android",
    lead: "The same recipes on iOS and Android, through @effect/ui-native. Use the -native components. Your web theme works as it is."
  },
  {
    id: "platforms-desktop",
    system: "desktop",
    area: "Platforms",
    section: "Platforms",
    title: "Desktop",
    lead: "The same recipes in native desktop windows, through Rune, GPUI or SwiftUI. Use the -rune, -gpui or -swiftui components."
  },
  {
    id: "platforms-web-build",
    system: "web-build",
    area: "Platforms",
    section: "Web in depth",
    title: "How it compiles",
    lead: "The Vite plugin evaluates recipes at build time, writes static CSS, and leaves a small module that picks class names."
  },
  {
    id: "platforms-web-adapters",
    system: "web-adapters",
    area: "Platforms",
    section: "Web in depth",
    title: "Adapters",
    lead: "The engine compiles whatever an adapter returns. The contract, and a minimal adapter."
  },
  {
    id: "system",
    system: "overview",
    area: "System",
    section: "Design system",
    title: "Overview",
    lead: "Tokens name values, recipes use them, themes fill them in, engines render."
  },
  {
    id: "system-tokens",
    system: "tokens",
    area: "System",
    section: "Design system",
    title: "Tokens",
    lead: "Typed names for design values. Recipes use them; themes must fill every one."
  },
  {
    id: "system-recipes",
    system: "recipes",
    area: "System",
    section: "Design system",
    title: "Recipes",
    lead: "Recipe.make describes a look as typed data: parts, variants, compound rules. No engine code."
  },
  {
    id: "system-themes",
    system: "themes",
    area: "System",
    section: "Design system",
    title: "Themes",
    lead: "The Theme.make API: groups as layers, modes on top, checked at build."
  },
  {
    id: "system-reference",
    system: "reference",
    area: "System",
    section: "Design system",
    title: "Reference",
    lead: "Every module of @weft/design-system and the engines, the manifest, and every error they raise."
  },
  {
    id: "loom",
    system: "loom",
    area: "Loom",
    section: "Loom",
    title: "Overview",
    lead: "A playground for your components in dev: change props live, and replay scenarios message by message."
  },
  {
    id: "loom-writing",
    system: "loom-writing",
    area: "Loom",
    section: "Loom",
    title: "Writing a loom",
    lead: "Loom.make: args to start from, a render function, and scenarios made of steps."
  },
  {
    id: "loom-react",
    system: "loom-react",
    area: "Loom",
    section: "Loom",
    title: "React looms",
    lead: "LoomReact.make: the same playground and scenarios for a React component."
  },
  {
    id: "loom-timeline",
    system: "loom-timeline",
    area: "Loom",
    section: "Loom",
    title: "Playground and timeline",
    lead: "Every message is a clip: step through them, scrub to any state, and share the address."
  },
  {
    id: "loom-sketches",
    system: "loom-sketches",
    area: "Loom",
    section: "Loom",
    title: "Sketches",
    lead: "Throwaway screens built from your components, that reload as you or an agent save them."
  },
  {
    id: "loom-setup",
    system: "loom-setup",
    area: "Loom",
    section: "Loom",
    title: "Setup and CI",
    lead: "Where Loom looks for looms, which theme it opens with, and checking every scenario in CI."
  }
]

export const sources = {
  contract,
  themes: {
    shadcn: shadcnTheme,
    astryx: astryxTheme,
    anthropic: anthropicTheme,
    linear: linearTheme,
    notion: notionTheme,
    posthog: posthogTheme,
    whop: whopTheme,
    clay: clayTheme,
    hq: hqTheme,
    stripe: stripeTheme,
    granola: granolaTheme,
    lovable: lovableTheme,
    mercury: mercuryTheme,
    ramp: rampTheme,
    grok: grokTheme,
    "wispr-flow": wisprFlowTheme
  }
}
