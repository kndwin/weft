import { UiSchema } from "@effect/ui"
import { OpenTui } from "@effect/ui-opentui"
import { OpenTuiTest } from "@effect/ui-opentui/testing"
import { it } from "@effect/vitest"
import { shadcnTui } from "@weft/theme-shadcn/tui"
import { Effect, Schema } from "effect"
import { writeFileSync } from "node:fs"
import { Platform as entry } from "/home/user/effect-ui-design-system/apps/docs/src/platform/platforms/catalog/checkout.view.ts"

const width = Number(process.env.W ?? 80)
it.effect("frame", () =>
  Effect.gen(function* () {
    const Gallery = OpenTui.component({ name: "G", model: Schema.Struct({}), message: UiSchema.TaggedEnum({ Noop: {} }) }).make({
      init: () => ({}),
      update: { Noop: ($) => $.model },
      view: (h) =>
        h.box.style({ flexDirection: entry.layout, flexWrap: "wrap", alignItems: "flex-start", columnGap: 2, rowGap: 1, paddingX: 2, paddingY: 1 })
          .children(...entry.showcase.map((s) => entry.tui?.render(h as never, { theme: shadcnTui, mode: "dark" }, s) as never))
    })
    const app = yield* OpenTuiTest.mount(Gallery, {}, { width, height: 60 })
    writeFileSync("/tmp/claude-0/-home-user-effect-ui-design-system/1af9a38d-5c49-51b8-b776-ff6c57bba1fe/scratchpad/tpl-fix/frame-" + width + ".txt", app.captureFrame().split("\n").map((l: string) => l.trimEnd()).join("\n"))
  })
)
