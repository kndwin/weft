import { VStack } from "@weft/components/layout/stack"
import type { Html } from "@effect/ui/html"
import type { Page } from "../../platform/content/content.schema.ts"
import { ExampleBlock } from "../../platform/example/example.component.ts"
import { examples } from "../../platform/example/registry.constant.ts"
import type { Look, Vars } from "../../platform/theme/theme.schema.ts"
import { PlatformsBlock } from "../../platform/platforms/platforms.component.ts"
import { PlatformsIntro } from "../../platform/platforms/platforms.view.ts"
import { Match } from "effect"
import { Blocks } from "../../platform/ui/blocks.view.ts"
import { Heading } from "../../platform/ui/ui.view.ts"
import { getInstallationSection } from "./component-docs.pure.ts"

export const ComponentDocsPage = <Msg>(h: Html.H<Msg>, page: Page, look: Look, vars: Vars) => [
  ...Match.value(page.id).pipe(
    Match.when("button", () => [
      VStack(h.section, { gap: "4" }).children(
        Heading(h, "Platforms"),
        PlatformsIntro(h),
        PlatformsBlock(h, `platforms-${page.id}`, vars)
      )
    ]),
    Match.orElse(() => [])
  ),
  VStack(h.section, { gap: "4" }).children(
    Heading(h, "Examples"),
    ...examples.filter((e) => e.page === page.id).map((e) => ExampleBlock(h, { id: e.id, ...look }))
  ),
  VStack(h.section, { gap: "3" }).children(
    Heading(h, "Installation"),
    ...Blocks(h, `installation-${page.id}`, getInstallationSection({ page }).blocks, false)
  )
]
