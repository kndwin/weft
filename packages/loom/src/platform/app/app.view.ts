import { Button } from "@weft/components/button"
import { Layout, LayoutContent, LayoutHeader, LayoutPanel } from "@weft/components/layout/layout"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import { Mount } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { Match, Option } from "effect"
import { getCurrentClip, getSeqAt } from "../../feature/timeline/timeline.pure.ts"
import { getControls } from "../../feature/controls/controls.pure.ts"
import type { Control } from "../../feature/controls/controls.schema.ts"
import { LoomCanvas } from "../canvas/canvas.command.ts"
import { Timeline } from "../../feature/timeline/timeline.view.ts"
import { Logo } from "../ui/ui.view.ts"
import { AppDef } from "./app.define.ts"
import {
  type AppModel,
  AppMessageSchema,
  type LoomEntry,
  type Selected,
  type ThemeEntry,
  type ViewModel
} from "./app.schema.ts"
import { getLook, getRenderers, getSelected, getSidebarLooms } from "./app.pure.ts"
import { mapWidthToCss } from "./app.pure.map.ts"
import { LoomRoute } from "../route/route.route.ts"
import type { Renderer } from "../loom/loom.schema.ts"

type H = Html.H<typeof AppMessageSchema.Type>

const css = (rules: Readonly<Record<string, string | number>>) =>
  Object.entries(rules)
    .map(([name, value]) => `${name}:${value}`)
    .join(";")

const when = <A>(condition: boolean, yes: () => A, no: () => A) =>
  Match.value(condition).pipe(Match.when(true, yes), Match.orElse(no))

const isSelected = (model: ViewModel, selected: Selected) =>
  model.selected.title === selected.title &&
  model.selected.scenario === selected.scenario &&
  model.selected.renderer === selected.renderer

const Entry = (h: H, model: ViewModel, selected: Selected, text: string) =>
  Button(h, {
    size: "1",
    tone: when(
      isSelected(model, selected),
      () => "neutral" as const,
      () => "ghost" as const
    ),
    fill: true,
    onPress: AppMessageSchema.PressedScenario({ selected }),
    children: text
  })

const LoomLinks = (h: H, model: ViewModel, loom: LoomEntry) =>
  VStack(h.div, { gap: "1", align: "stretch" }).children(
    Text(h.div, { weight: "semibold" }).children(loom.title),
    Entry(h, model, { title: loom.title, scenario: "", renderer: loom.renderer }, "◇ Playground"),
    ...when(
      loom.scenarios.length === 0,
      () => [],
      () => [Text(h.div, { size: "1", tone: "muted", caps: true }).children("Scenarios")]
    ),
    ...loom.scenarios.map((scenario, index) =>
      Entry(h, model, { title: loom.title, scenario, renderer: loom.renderer }, `${index + 1} · ${scenario}`)
    )
  )

const Group = (h: H, model: ViewModel, heading: string, looms: ReadonlyArray<LoomEntry>) =>
  when(
    looms.length === 0,
    () => [],
    () => [
      Text(h.div, { size: "1", tone: "muted", caps: true }).children(heading),
      ...getSidebarLooms({ looms, renderer: model.selected.renderer }).map((loom) => LoomLinks(h, model, loom))
    ]
  )

const Sidebar = AppDef.fragment((h, model: ViewModel) => {
  const sketches = h.props.looms.filter((loom) => loom.sketch)
  return VStack(h.nav, { gap: "6", align: "stretch" }).children(
    ...when(
      sketches.length === 0,
      () => [],
      () => [
        Button(h, {
          size: "1",
          tone: when(
            model.route.search.follow === "sketches",
            () => "primary" as const,
            () => "neutral" as const
          ),
          fill: true,
          onPress: AppMessageSchema.PressedFollow(),
          children: when(
            model.route.search.follow === "sketches",
            () => "● Following sketches",
            () => "○ Follow sketches"
          )
        })
      ]
    ),
    ...Group(h, model, "Sketches", sketches.toReversed()),
    ...Group(
      h,
      model,
      "Components",
      h.props.looms.filter((loom) => !loom.sketch)
    )
  )
})

const hasDark = (themes: ReadonlyArray<ThemeEntry>, model: ViewModel) =>
  themes.some((theme) => theme.name === model.theme && theme.modes.includes("dark"))

const Header = AppDef.fragment((h, model: ViewModel) =>
  LayoutHeader(h.header).children(
    HStack(h.div, { gap: "2" }).children(
      Logo(h, 22),
      Text(h.span, { weight: "semibold" }).children("Weft"),
      Text(h.span, { tone: "muted" }).children("Loom")
    ),
    HStack(h.div, { gap: "2" }).children(
      Text(h.span, { size: "2", tone: "muted" }).children("Theme"),
      ...h.props.themes.map((theme) =>
        Button(h, {
          size: "1",
          tone: when(
            theme.name === model.theme,
            () => "neutral" as const,
            () => "ghost" as const
          ),
          onPress: AppMessageSchema.PressedTheme({ theme: theme.name }),
          children: theme.name
        })
      ),
      ...when(
        hasDark(h.props.themes, model),
        () => [
          Button(h, {
            size: "1",
            onPress: AppMessageSchema.PressedMode(),
            children: when(
              model.mode === "light",
              () => "☾ Dark",
              () => "☀ Light"
            )
          })
        ],
        () => []
      )
    )
  )
)

const title = (model: ViewModel) =>
  when(
    model.selected.scenario === "",
    () => `${model.selected.title} · Playground`,
    () => `${model.selected.title} · ${model.selected.scenario}`
  )

const fullHref = (model: ViewModel) =>
  LoomRoute.print({
    ...model.route,
    search: {
      ...model.route.search,
      story: model.selected.title,
      scenario: model.selected.scenario,
      renderer: model.selected.renderer,
      view: "full"
    }
  })

const Full = AppDef.fragment((h, model: ViewModel) =>
  h.div
    .attr(
      "style",
      css({
        "min-height": "100vh",
        "box-sizing": "border-box",
        padding: "24px",
        background: "var(--gray-1)",
        color: "var(--gray-12)",
        "font-family": "var(--font-body)",
        "font-size": "var(--text-2)",
        "line-height": 1.6
      })
    )
    .children(
      h.div
        .attr(
          "style",
          css({ width: mapWidthToCss({ width: model.route.search.width }), "max-width": "100%", margin: "0 auto" })
        )
        .onMount(
          LoomCanvas({
            title: model.selected.title,
            scenario: model.selected.scenario,
            renderer: model.selected.renderer,
            run: model.run,
            seq: null,
            edit: model.edit,
            devtools: false
          }).pipe(Mount.map((recording) => AppMessageSchema.Recorded(recording)))
        )
    )
)

const rendererLabel = (renderer: Renderer) =>
  Match.value(renderer).pipe(
    Match.when("react", () => "React"),
    Match.orElse(() => "Effect UI")
  )

const RendererSwitch = AppDef.fragment((h, model: ViewModel) => {
  const renderers = getRenderers({ looms: h.props.looms, title: model.selected.title })
  return HStack(h.div, { gap: "1" })
    .attr("role", "group")
    .attr("aria-label", "Renderer")
    .children(
      ...when(
        renderers.length < 2 && model.selected.renderer === "effect-ui",
        () => [],
        () =>
          renderers.map((renderer) =>
            Button(h, {
              size: "1",
              tone: when(
                renderer === model.selected.renderer,
                () => "neutral" as const,
                () => "ghost" as const
              ),
              onPress: AppMessageSchema.PressedRenderer({ renderer }),
              children: rendererLabel(renderer)
            })
          )
      )
    )
})

const Canvas = AppDef.fragment((h, model: ViewModel) =>
  h.div
    .attr(
      "style",
      css({
        position: "relative",
        flex: 1,
        display: "grid",
        "place-items": "center",
        "min-height": 0,
        "background-image": "radial-gradient(circle, var(--gray-6) 1px, transparent 1px)",
        "background-size": "16px 16px",
        "border-bottom": "1px solid var(--gray-6)"
      })
    )
    .children(
      HStack(h.div, { gap: "3" })
        .attr("style", css({ position: "absolute", top: "8px", left: "16px" }))
        .children(
          Text(h.div, { size: "1", tone: "muted", mono: true }).children(title(model)),
          RendererSwitch(h, model)
        ),
      Text(h.a, { size: "1", tone: "muted" })
        .attr("href", fullHref(model))
        .attr("target", "_blank")
        .attr("style", css({ position: "absolute", top: "10px", right: "16px" }))
        .children("Full screen ↗"),
      h.div
        .attr(
          "style",
          css({ width: "fit-content", "min-width": "280px", "max-width": "90%", "padding-bottom": "120px" })
        )
        .attr("data-loom-canvas", "")
        .onMount(
          LoomCanvas({
            title: model.selected.title,
            scenario: model.selected.scenario,
            renderer: model.selected.renderer,
            run: model.run,
            seq: Match.value(model.at).pipe(
              Match.when(null, () => null),
              Match.orElse((at) => getSeqAt({ clips: model.clips, at }))
            ),
            edit: model.edit,
            devtools: model.selected.renderer === "effect-ui"
          }).pipe(Mount.map((recording) => AppMessageSchema.Recorded(recording)))
        )
    )
)

const AppTimeline = AppDef.fragment((h, model: ViewModel) =>
  Timeline(h, {
    title: model.selected.title,
    scenario: model.selected.scenario,
    clips: model.clips,
    at: model.at,
    from: model.from,
    onRun: () => AppMessageSchema.PressedRun(),
    onStep: (direction) => AppMessageSchema.PressedStep({ direction }),
    onScrub: (at) => AppMessageSchema.Scrubbed({ at })
  })
)

const Block = (h: H, heading: string, body: string) =>
  VStack(h.div, { gap: "1", align: "stretch" }).children(
    Text(h.div, { size: "1", tone: "muted", caps: true }).children(heading),
    Text(h.pre, { size: "1", mono: true })
      .attr(
        "style",
        css({
          margin: 0,
          padding: "8px 10px",
          "border-radius": "6px",
          background: "var(--gray-3)",
          "white-space": "pre-wrap"
        })
      )
      .children(body)
  )

const field = css({
  width: "100%",
  "box-sizing": "border-box",
  padding: "6px 8px",
  "border-radius": "6px",
  border: "1px solid var(--gray-6)",
  background: "var(--gray-1)",
  color: "var(--gray-12)",
  font: "inherit",
  "font-size": "13px"
})

const ControlInput = (h: H, control: Control) =>
  Match.value(control.kind).pipe(
    Match.when("boolean", () =>
      Button(h, {
        size: "1",
        tone: when(
          control.value === "true",
          () => "primary" as const,
          () => "neutral" as const
        ),
        onPress: AppMessageSchema.EditedArg({
          name: control.name,
          kind: "boolean",
          value: String(control.value !== "true")
        }),
        children: control.value
      })
    ),
    Match.when("json", () =>
      Text(h.pre, { size: "1", mono: true })
        .attr("style", css({ margin: 0, "white-space": "pre-wrap", opacity: 0.7 }))
        .children(control.value)
    ),
    Match.when("multiline", () =>
      h.textarea
        .attr("aria-label", control.name)
        .attr("rows", "6")
        .attr("style", `${field};font-family:var(--font-mono);font-size:12px;resize:vertical`)
        .value(control.value)
        .on("change", ({ value }) => AppMessageSchema.EditedArg({ name: control.name, kind: "text", value }))
    ),
    Match.orElse((kind) =>
      h.input
        .attr("aria-label", control.name)
        .attr(
          "type",
          when(
            kind === "number",
            () => "number",
            () => "text"
          )
        )
        .attr("style", field)
        .attr("value", control.value)
        .on("change", ({ value }) => AppMessageSchema.EditedArg({ name: control.name, kind, value }))
    )
  )

const Controls = (h: H, model: ViewModel) =>
  VStack(h.div, { gap: "3", align: "stretch" }).children(
    Text(h.div, { size: "1", tone: "muted", caps: true }).children("Controls"),
    ...getControls({ args: model.args }).map((control) =>
      VStack(h.label, { gap: "1", align: "stretch" }).children(
        Text(h.span, { size: "1", mono: true }).children(control.name),
        ControlInput(h, control)
      )
    )
  )

const live = (model: ViewModel) => model.selected.scenario === "" && model.at === null

const Inspector = AppDef.fragment((h, model: ViewModel) =>
  VStack(h.div, { gap: "6", align: "stretch" }).children(
    ...when(
      live(model),
      () => [Controls(h, model)],
      () => []
    ),
    Option.match(getCurrentClip({ clips: model.clips, at: model.at }), {
      onNone: () =>
        Text(h.div, { tone: "muted", size: "2" }).children(
          "No messages yet. Interact with the component, or run a scenario."
        ),
      onSome: (clip) =>
        VStack(h.div, { gap: "4", align: "stretch" }).children(
          Block(
            h,
            `Message #${clip.seq}`,
            `${clip.tag}${when(
              clip.payload === "",
              () => "",
              () => ` ${clip.payload}`
            )}`
          ),
          Block(h, `${model.selected.title} model`, clip.model),
          ...when(
            live(model),
            () => [],
            () => [Block(h, "Args", clip.args)]
          )
        )
    })
  )
)

const Main = AppDef.fragment((h, model: ViewModel) =>
  Layout(h.div)
    .attr("data-theme", model.theme)
    .attr(
      "data-mode",
      when(
        hasDark(h.props.themes, model),
        () => model.mode,
        () => "light"
      )
    )
    .children(
      Header(h, model),
      LayoutPanel(h.aside, { side: "start" }).children(Sidebar(h, model)),
      LayoutContent(h.main)
        .attr(
          "style",
          css({ display: "flex", "flex-direction": "column", padding: 0, height: "calc(100vh - var(--size-header))" })
        )
        .children(Canvas(h, model), AppTimeline(h, model)),
      LayoutPanel(h.aside, { side: "end" }).children(Inspector(h, model))
    )
)

export const view = AppDef.view((h, base: AppModel) => {
  const model: ViewModel = {
    ...base,
    selected: getSelected({ looms: h.props.looms, route: base.route }),
    ...getLook({ themes: h.props.themes, theme: h.props.theme, route: base.route })
  }
  return Match.value(model.route.search.view).pipe(
    Match.when("full", () =>
      h.div.attr("data-theme", model.theme).attr("data-mode", model.mode).children(Full(h, model))
    ),
    Match.orElse(() => Main(h, model))
  )
})
