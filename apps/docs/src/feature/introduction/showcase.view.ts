import { Section } from "@weft/components/layout/section"
import { Center } from "@weft/components/layout/center"
import { HStack, VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import { ToggleGroup } from "@weft/components/toggle-group"
import { Match, Schema } from "effect"
import { examples } from "../../platform/example/registry.constant.ts"
import { platformEntries, platformTabs } from "../../platform/platforms/platforms.constant.ts"
import { PlatformSchema } from "../../platform/platforms/platforms.schema.ts"
import { PlatformsSection } from "../../platform/platforms/platforms.view.ts"
import { showcaseTemplates } from "./introduction.constant.ts"
import { ShowcaseDef } from "./showcase.define.ts"
import { ShowcaseMessageSchema } from "./showcase.schema.ts"

export const view = ShowcaseDef.view((h, model) => {
  const { platform, vars } = h.props
  const template = showcaseTemplates.find((entry) => entry.page === model.template) ?? showcaseTemplates[0]!
  return Section(h.div, { surface: "card" })
    .attr("style", "border-radius:var(--radius-container)")
    .children(
      Section(h.div, { pad: "3", divided: true }).children(
        HStack(h.div, { justify: "between", gap: "3", wrap: true }).children(
          HStack(h.div, { gap: "2", wrap: true }).children(
            Text(h.span, { size: "1", tone: "muted", mono: true, caps: true }).children("Template"),
            ToggleGroup(h, {
              key: "showcase-template",
              label: "Template",
              size: "1",
              items: showcaseTemplates.map((entry) => ({ value: entry.page, label: entry.title })),
              value: [template.page],
              onToggle: ({ value }) =>
                Match.value(value[0]).pipe(
                  Match.when(Match.string, (page) => ShowcaseMessageSchema.PickedTemplate({ template: page })),
                  Match.orElse(() => undefined)
                )
            })
          ),
          HStack(h.div, { gap: "2", wrap: true }).children(
            Text(h.span, { size: "1", tone: "muted", mono: true, caps: true }).children("Platform"),
            ToggleGroup(h, {
              key: "showcase-platform",
              label: "Platform",
              size: "1",
              items: platformTabs.map((tab) => ({ value: tab.value, label: tab.label })),
              value: [platform],
              onToggle: ({ value }) =>
                Match.value(value[0]).pipe(
                  Match.when(Schema.is(PlatformSchema), (picked) =>
                    ShowcaseMessageSchema.PickedPlatform({ platform: picked })
                  ),
                  Match.orElse(() => undefined)
                )
            })
          )
        )
      ),
      VStack(h.div, { gap: "0" })
        .attr("style", "max-height:720px;overflow:auto")
        .children(
          PlatformsSection(h, {
            platform,
            vars,
            name: template.title,
            entry: platformEntries[template.page],
            web: () =>
              Section(h.div, { surface: "base", pad: "6" }).children(
                Center(h.div).children(
                  ...examples
                    .filter((example) => example.page === template.page)
                    .slice(0, 1)
                    .map((example) => example.component(h, { key: `showcase-${example.id}` }))
                )
              )
          })
        )
    )
})
