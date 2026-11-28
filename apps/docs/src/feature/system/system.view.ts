import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import { Match } from "effect"
import type { SystemPageId } from "../../platform/content/system.schema.ts"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { systemPages } from "./system.constant.ts"

export const SystemPage = <Msg>(h: Html.H<Msg>, id: SystemPageId) => {
  const { notice, sections } = systemPages[id]
  return [
    ...Match.value(notice).pipe(
      Match.when(undefined, () => []),
      Match.orElse((block) => Blocks(h, `system-${id}-notice`, [block], false))
    ),
    ...sections.map((section, index) =>
      VStack(h.section, { gap: "3" }).children(
        Heading(h, section.heading),
        ...Blocks(h, `system-${id}-${index}`, section.blocks, false)
      )
    )
  ]
}
