import type * as Loom from "../loom/loom.make.ts"
import type * as LoomReact from "../loom/loom-react.make.ts"
import { RendererSchema, type ScenarioWithArgs } from "../loom/loom.schema.ts"
import type { MessageLog } from "@effect/ui"
import { Mount } from "@effect/ui"
import { BrowserHost } from "@effect/ui/html"
import { DevTools } from "@effect/ui-devtools"
import {
  Array,
  Context,
  Duration,
  Effect,
  Exit,
  Layer,
  Match,
  Option,
  Predicate,
  Queue,
  Ref,
  Schema,
  Scope,
  Stream
} from "effect"
import { MessageLog as Log } from "@effect/ui"
import type { Recording } from "../../feature/timeline/timeline.schema.ts"
import { mapMessageToLabel } from "../../feature/timeline/timeline.pure.map.ts"
import { LoomHost } from "../host/host.component.ts"
import { ReactCanvas, type ReactCanvasControls } from "./canvas-react.command.ts"

export class LoomRegistry extends Context.Service<LoomRegistry, ReadonlyArray<Loom.Loom | LoomReact.LoomReact>>()(
  "weft/loom/LoomRegistry"
) {}

export class LoomLoader extends Context.Service<
  LoomLoader,
  (input: {
    readonly title: string
    readonly renderer: typeof RendererSchema.Type
  }) => Effect.Effect<Option.Option<Loom.Loom | LoomReact.LoomReact>>
>()("weft/loom/LoomLoader") {}

const stepGap = 400
const firstStep = 300

const depthOf = (path: string) => path.split("/").length - 1

const isStateEntry = (entry: MessageLog.Entry) =>
  Predicate.isTagged(entry, "Mounted") ||
  Predicate.isTagged(entry, "Update") ||
  Predicate.isTagged(entry, "PropsChanged")

const instanceEntries = (entries: ReadonlyArray<MessageLog.Entry>) =>
  entries.filter((entry): entry is MessageLog.InstanceEntry => "path" in entry)

const hostPath = (entries: ReadonlyArray<MessageLog.Entry>) =>
  Array.findFirst(
    instanceEntries(entries),
    (entry) => Predicate.isTagged(entry, "Mounted") && depthOf(entry.path) === 1
  ).pipe(Option.map((entry) => entry.path))

const modelAt = (entries: ReadonlyArray<MessageLog.Entry>, path: string, seq: number) =>
  Array.findLast(
    instanceEntries(entries),
    (entry) =>
      entry.path === path &&
      entry.seq <= seq &&
      (Predicate.isTagged(entry, "Mounted") || Predicate.isTagged(entry, "Update"))
  ).pipe(Option.map((entry) => (entry as MessageLog.Update).model))

const propsAt = (entries: ReadonlyArray<MessageLog.Entry>, path: string, seq: number) =>
  Array.findLast(
    instanceEntries(entries),
    (entry) => entry.path === path && entry.seq <= seq && isStateEntry(entry)
  ).pipe(Option.map((entry) => (entry as MessageLog.Update).props))

const show = (value: Option.Option<unknown>) =>
  Option.match(value, { onNone: () => "", onSome: (v) => JSON.stringify(v, null, 2) ?? "" })

const clipsOf = (entries: ReadonlyArray<MessageLog.Entry>) =>
  instanceEntries(entries)
    .filter((entry): entry is MessageLog.Update => Predicate.isTagged(entry, "Update"))
    .map((entry, index, updates) => ({
      seq: entry.seq,
      at: entry.at,
      ...mapMessageToLabel({ message: entry.message }),
      model: show(Option.some(entry.model)),
      args: show(
        Option.flatMap(hostPath(entries), (host) =>
          modelAt(
            entries,
            host,
            Option.match(Array.get(updates, index + 1), {
              onNone: () => Number.MAX_SAFE_INTEGER,
              onSome: (next) => next.seq - 1
            })
          )
        )
      )
    }))

const latestArgs = (entries: ReadonlyArray<MessageLog.Entry>) =>
  show(Option.flatMap(hostPath(entries), (host) => modelAt(entries, host, Number.MAX_SAFE_INTEGER)))

const recordingOf = (entries: ReadonlyArray<MessageLog.Entry>, from: number): Recording => ({
  clips: clipsOf(entries),
  args: latestArgs(entries),
  from
})

const hostInstance = (entries: ReadonlyArray<MessageLog.Entry>) =>
  Array.findFirst(
    instanceEntries(entries),
    (entry) => Predicate.isTagged(entry, "Mounted") && depthOf(entry.path) === 1
  ).pipe(Option.map((entry) => entry.instance))

const stateAt = (entries: ReadonlyArray<MessageLog.Entry>, seq: number) => (path: string) =>
  Option.match(modelAt(entries, path, seq), {
    onNone: () => undefined,
    onSome: (model) => ({ model, props: Option.getOrUndefined(propsAt(entries, path, seq)) })
  })

const scenarioOf = (loom: Loom.Loom | LoomReact.LoomReact, name: string) =>
  Option.fromNullishOr(loom.scenarios[name]).pipe(
    Option.map((scenario) =>
      Match.value(scenario).pipe(
        Match.when(Array.isArray, (steps) => ({ args: {}, steps: steps as ReadonlyArray<Loom.Step> })),
        Match.orElse((withArgs) => withArgs as ScenarioWithArgs)
      )
    ),
    Option.getOrElse(() => ({ args: {}, steps: [] as ReadonlyArray<Loom.Step> }))
  )

const anchorPopups = (node: HTMLElement) =>
  Effect.sync(() =>
    node.querySelectorAll<HTMLElement>("[inert] [popover]").forEach((popup) => {
      const anchor = Option.fromNullishOr(
        node.querySelector<HTMLElement>(`[inert] [aria-controls="${popup.id}"]`) ??
          popup.parentElement?.querySelector<HTMLElement>("[aria-haspopup]")
      )
      Option.map(anchor, (trigger) => {
        const box = trigger.getBoundingClientRect()
        popup.style.position = "fixed"
        popup.style.inset = "auto"
        popup.style.top = `${box.bottom + 4}px`
        popup.style.left = `${box.left}px`
        popup.style.minWidth = `${box.width}px`
      })
    })
  )

const dispatchTo = (root: BrowserHost.Controllable, entries: ReadonlyArray<MessageLog.Entry>, message: unknown) => {
  const instances = Array.dedupe(
    instanceEntries(entries)
      .filter((entry) => Predicate.isTagged(entry, "Mounted"))
      .toSorted((a, b) => depthOf(b.path) - depthOf(a.path))
      .map((entry) => entry.instance)
  )
  return Array.findFirst(
    Array.getSomes(instances.map((instance) => Option.fromNullishOr(root.instance(instance)))),
    (instance) => Schema.is(instance.message)(message)
  ).pipe(
    Option.match({
      onNone: () => Effect.void,
      onSome: (instance) => Effect.asVoid(instance.dispatch(message))
    })
  )
}

type SessionControls = Omit<ReactCanvasControls, "markFrom">

const noControls: SessionControls = { scrub: () => Effect.void, edit: () => Effect.void }

const delayOf = (index: number) =>
  Duration.millis(
    Match.value(index).pipe(
      Match.when(0, () => firstStep),
      Match.orElse(() => stepGap)
    )
  )

const runSteps = (
  steps: ReadonlyArray<Loom.Step>,
  container: HTMLElement,
  onFirst: Effect.Effect<void>,
  dispatch: (message: unknown) => Effect.Effect<void>
) =>
  Effect.forEach(
    steps,
    (step, index) =>
      Effect.sleep(delayOf(index)).pipe(
        Effect.andThen(
          Match.value(index).pipe(
            Match.when(0, () => onFirst),
            Match.orElse(() => Effect.void)
          )
        ),
        Effect.andThen(
          Match.value(step).pipe(
            Match.when(Predicate.isFunction, (act) =>
              Effect.sync(() => (act as (root: HTMLElement) => void)(container))
            ),
            Match.orElse(dispatch)
          )
        )
      ),
    { discard: true }
  )

const scrubEffectUi = (
  node: HTMLElement,
  entries: ReadonlyArray<MessageLog.Entry>,
  root: Ref.Ref<Option.Option<BrowserHost.Controllable>>,
  paused: Ref.Ref<number | null>,
  seq: number | null
) =>
  Effect.gen(function* () {
    const was = yield* Ref.get(paused)
    const controllable = yield* Ref.get(root)
    yield* Match.value(Option.isSome(controllable) && was !== seq).pipe(
      Match.when(false, () => Effect.void),
      Match.orElse(() =>
        Effect.gen(function* () {
          const found = Option.getOrThrow(controllable)
          yield* Ref.set(paused, seq)
          yield* Match.value(seq).pipe(
            Match.when(null, () => found.resume),
            Match.orElse((at) => found.pause(stateAt(entries, at)).pipe(Effect.andThen(anchorPopups(node))))
          )
        })
      )
    )
  })

const editEffectUi = (
  entries: ReadonlyArray<MessageLog.Entry>,
  root: Ref.Ref<Option.Option<BrowserHost.Controllable>>,
  patch: string
) =>
  Ref.get(root).pipe(
    Effect.flatMap((controllable) =>
      Option.match(
        Option.flatMap(
          Option.zipWith(controllable, hostInstance(entries), (c, n) => c.instance(n)),
          Option.fromNullishOr
        ),
        {
          onNone: () => Effect.void,
          onSome: (instance) => Effect.asVoid(instance.dispatch(JSON.parse(patch)))
        }
      )
    )
  )

const mountEffectUi = (input: {
  readonly loom: Loom.Loom
  readonly name: string
  readonly from: number
  readonly node: HTMLElement
  readonly container: HTMLElement
  readonly scope: Scope.Scope
  readonly devtools: boolean
  readonly emit: (recording: Recording) => void
}) =>
  Effect.gen(function* () {
    const { container, scope } = input
    const entries: Array<MessageLog.Entry> = []
    const root = yield* Ref.make(Option.none<BrowserHost.Controllable>())
    const paused = yield* Ref.make<number | null>(null)
    const last = { key: "" }
    const from = { seq: input.from }
    const devtools = yield* Match.value(input.devtools).pipe(
      Match.when(true, () =>
        Layer.build(DevTools.layer({ position: "BottomLeft" })).pipe(
          Scope.provide(scope),
          Effect.map((context) => ({
            controllables: Context.get(context, BrowserHost.Controllables),
            logs: [Context.get(context, Log.MessageLog)]
          }))
        )
      ),
      Match.orElse(() =>
        Effect.succeed({
          controllables: { register: () => () => {} } satisfies BrowserHost.Controllables,
          logs: []
        })
      )
    )
    const log = Log.fanoutAll([
      ...devtools.logs,
      {
        enabled: true,
        record: (entry) => {
          entries.push(entry)
          const recording = recordingOf(entries, from.seq)
          const key = JSON.stringify(recording)
          if (key === last.key) {
            return
          }
          last.key = key
          input.emit(recording)
        }
      }
    ])
    const controllables: BrowserHost.Controllables = {
      register: (controllable) => {
        Effect.runSync(Ref.set(root, Option.some(controllable)))
        return devtools.controllables.register(controllable)
      }
    }
    const scenario = scenarioOf(input.loom, input.name)
    yield* BrowserHost.mountEffect(LoomHost, { loom: input.loom, args: scenario.args }, container).pipe(
      Effect.provideService(Log.MessageLog, log),
      Effect.provideService(BrowserHost.Controllables, controllables),
      Scope.provide(scope)
    )
    yield* runSteps(
      scenario.steps,
      container,
      Effect.sync(() => {
        from.seq = entries.at(-1)?.seq ?? 0
        input.emit(recordingOf(entries, from.seq))
      }),
      (message) =>
        Ref.get(root).pipe(
          Effect.flatMap(
            Option.match({
              onNone: () => Effect.void,
              onSome: (controllable) => dispatchTo(controllable, entries, message)
            })
          )
        )
    ).pipe(Effect.forkIn(scope))
    return {
      scrub: (seq: number | null) => scrubEffectUi(input.node, entries, root, paused, seq),
      edit: (patch: string) => editEffectUi(entries, root, patch)
    } satisfies SessionControls
  })

const mountReact = (input: {
  readonly loom: LoomReact.LoomReact
  readonly name: string
  readonly from: number
  readonly container: HTMLElement
  readonly scope: Scope.Scope
  readonly emit: (recording: Recording) => void
}) =>
  Effect.gen(function* () {
    const scenario = scenarioOf(input.loom, input.name)
    const controls = yield* ReactCanvas({ ...input, args: scenario.args })
    yield* runSteps(scenario.steps, input.container, controls.markFrom, () => Effect.void).pipe(
      Effect.forkIn(input.scope)
    )
    return { scrub: controls.scrub, edit: controls.edit } satisfies SessionControls
  })

const findLoom = (
  looms: ReadonlyArray<Loom.Loom | LoomReact.LoomReact>,
  title: string,
  renderer: typeof RendererSchema.Type
) =>
  Array.findFirst(
    looms,
    (loom) =>
      loom.title === title &&
      Match.value(loom["~weft"]).pipe(
        Match.when("LoomReact", () => renderer === "react"),
        Match.orElse(() => renderer === "effect-ui")
      )
  )

export const LoomCanvas = Mount.makeStream(
  "weft/loom/Canvas",
  {
    args: {
      title: Schema.String,
      scenario: Schema.String,
      renderer: RendererSchema,
      run: Schema.Number,
      seq: Schema.NullOr(Schema.Number),
      edit: Schema.Struct({ count: Schema.Number, patch: Schema.String }),
      devtools: Schema.Boolean
    }
  },
  (node: HTMLElement, _args, changes) =>
    Stream.unwrap(
      Effect.gen(function* () {
        const registry = yield* Effect.serviceOption(LoomRegistry)
        const loader = yield* Effect.serviceOption(LoomLoader)
        const load = (title: string, renderer: typeof RendererSchema.Type) =>
          Option.match(loader, {
            onSome: (loadLoom) => loadLoom({ title, renderer }),
            onNone: () =>
              Effect.succeed(
                findLoom(
                  Option.getOrElse(registry, () => []),
                  title,
                  renderer
                )
              )
          })
        const out = yield* Queue.unbounded<Recording>()
        const session = yield* Ref.make(
          Option.none<{
            readonly key: string
            readonly scope: Scope.Closeable
            readonly edits: Ref.Ref<number>
            readonly controls: SessionControls
          }>()
        )
        const emit = (recording: Recording) => {
          Queue.offerUnsafe(out, recording)
        }

        const start = (
          title: string,
          renderer: typeof RendererSchema.Type,
          name: string,
          key: string,
          edits: number,
          withDevtools: boolean
        ) =>
          Effect.gen(function* () {
            yield* Ref.getAndSet(session, Option.none()).pipe(
              Effect.flatMap(
                Option.match({ onNone: () => Effect.void, onSome: (s) => Scope.close(s.scope, Exit.void) })
              )
            )
            node.replaceChildren()
            const container = node.appendChild(document.createElement("div"))
            const scope = yield* Scope.make()
            const editCount = yield* Ref.make(edits)
            const from = Match.value(name).pipe(
              Match.when("", () => 0),
              Match.orElse(() => Number.MAX_SAFE_INTEGER)
            )
            yield* Queue.offer(out, { clips: [], args: "", from })
            const found = yield* load(title, renderer)
            const controls = yield* Option.match(found, {
              onNone: () => Effect.succeed(noControls),
              onSome: (found) =>
                Match.value(found).pipe(
                  Match.when({ "~weft": "LoomReact" }, (loom) =>
                    mountReact({ loom: loom as LoomReact.LoomReact, name, from, container, scope, emit })
                  ),
                  Match.orElse((loom) =>
                    mountEffectUi({
                      loom: loom as Loom.Loom,
                      name,
                      from,
                      node,
                      container,
                      scope,
                      devtools: withDevtools,
                      emit
                    })
                  )
                )
            })
            yield* Ref.set(session, Option.some({ key, scope, edits: editCount, controls }))
          })

        const update = (count: number, patch: string, seq: number | null) =>
          Ref.get(session).pipe(
            Effect.flatMap(
              Option.match({
                onNone: () => Effect.void,
                onSome: (s) =>
                  Ref.getAndSet(s.edits, count).pipe(
                    Effect.flatMap((was) =>
                      Match.value(was !== count && patch !== "").pipe(
                        Match.when(false, () => Effect.void),
                        Match.orElse(() => s.controls.edit(patch))
                      )
                    ),
                    Effect.andThen(s.controls.scrub(seq))
                  )
              })
            )
          )

        yield* changes.pipe(
          Stream.runForEach((args) =>
            Effect.gen(function* () {
              const key = `${args.title}/${args.renderer}/${args.scenario}/${args.run}/${args.devtools}`
              const current = yield* Ref.get(session)
              yield* Match.value(Option.exists(current, (s) => s.key === key)).pipe(
                Match.when(true, () => update(args.edit.count, args.edit.patch, args.seq)),
                Match.orElse(() => start(args.title, args.renderer, args.scenario, key, args.edit.count, args.devtools))
              )
            })
          ),
          Effect.forkScoped
        )

        yield* Effect.addFinalizer(() =>
          Ref.get(session).pipe(
            Effect.flatMap(Option.match({ onNone: () => Effect.void, onSome: (s) => Scope.close(s.scope, Exit.void) }))
          )
        )

        return Stream.fromQueue(out)
      })
    )
)
