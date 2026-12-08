import { Match } from "effect"
import { siteUrl } from "../content/site.constant.ts"
import type { MapBlockToMarkdownInput } from "./markdown.schema.ts"

const getFence = ({ code }: { readonly code: string }) =>
  "`".repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)))

const getCodeMarkdown = ({
  code,
  title,
  language
}: {
  readonly code: string
  readonly title: string | undefined
  readonly language: string | undefined
}) => {
  const fence = getFence({ code })
  const info = [
    Match.value(language).pipe(
      Match.when("shell", () => "bash"),
      Match.when("plain", () => "text"),
      Match.orElse(() => "ts")
    ),
    ...Match.value(title).pipe(
      Match.when(undefined, () => []),
      Match.orElse((name) => [`title="${name}"`])
    )
  ].join(" ")
  return `${fence}${info}\n${code.trimEnd()}\n${fence}`
}

export const mapBlockToMarkdown = ({ block }: MapBlockToMarkdownInput): string =>
  Match.value(block).pipe(
    Match.tag("Text", ({ text }) => text),
    Match.tag("Notice", ({ text }) => `> ${text}`),
    Match.tag("Code", ({ code, title, language }) => getCodeMarkdown({ code, title, language })),
    Match.tag("Entries", ({ entries }) =>
      entries
        .map((entry) =>
          [
            `### ${entry.title}`,
            entry.text,
            ...Match.value(entry.code).pipe(
              Match.when(undefined, () => []),
              Match.orElse((code) => [getCodeMarkdown({ code, title: undefined, language: entry.language })])
            )
          ].join("\n\n")
        )
        .join("\n\n")
    ),
    Match.tag("Loom", ({ title, scenarios }) =>
      [`**Live loom: ${title}**`, ...scenarios.map((scenario, index) => `${index + 1}. ${scenario}`)].join("\n")
    ),
    Match.tag("Diagram", ({ title, idle, steps }) =>
      [`**${title}**`, `0. ${idle}`, ...steps.map((step, index) => `${index + 1}. ${step.caption}`)].join("\n")
    ),
    Match.tag("Terminal", ({ frame, title }) => {
      const screen = frame.lines
        .map((line) =>
          line
            .map((span) => span.text)
            .join("")
            .trimEnd()
        )
        .join("\n")
      return `\`\`\`text title="${title}"\n${screen}\n\`\`\``
    }),
    Match.tag("Image", ({ src, alt, caption }) =>
      [
        `![${alt}](${siteUrl}${src})`,
        ...Match.value(caption).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [`*${text}*`])
        )
      ].join("\n\n")
    ),
    Match.exhaustive
  )
