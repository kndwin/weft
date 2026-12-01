import { Button as BaseButton } from "@base-ui/react/button"
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { useEffect, useState } from "react"
import { CodeBlockWebRecipe } from "./code-block.component.recipe.web.ts"
import type { CodeFile, Language, LineMark } from "./code-block.schema.ts"
import { mapCodeToHighlightTokens } from "./highlight.pure.map.ts"

const collapseAfter = 24

const flag = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const Icon = ({ d }: { readonly d: string }) => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
)

const copyPath =
  "M8 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2zM16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
const checkPath = "M20 6 9 17l-5-5"

const Root = ReactStyle.make(CodeBlockWebRecipe)("div")
const Header = ReactStyle.make(CodeBlockWebRecipe, { slot: "header" })("div")
const Title = ReactStyle.make(CodeBlockWebRecipe, { slot: "title" })("span")
const Tabs = ReactStyle.make(CodeBlockWebRecipe, { slot: "tabs" })("div")
const Tab = ReactStyle.make(CodeBlockWebRecipe, { slot: "tab" })(BaseButton)
const Copy = ReactStyle.make(CodeBlockWebRecipe, { slot: "copy" })(BaseButton)
const Content = ReactStyle.make(CodeBlockWebRecipe, { slot: "content" })("pre")
const Line = ReactStyle.make(CodeBlockWebRecipe, { slot: "line" })("span")
const LineNumber = ReactStyle.make(CodeBlockWebRecipe, { slot: "lineNumber" })("span")
const Token = ReactStyle.make(CodeBlockWebRecipe, { slot: "token" })("span")
const Scroll = ReactStyle.make(CodeBlockWebRecipe, { slot: "scroll" })(BaseScrollArea.Root)
const Scrollbar = ReactStyle.make(CodeBlockWebRecipe, { slot: "scrollbar" })(BaseScrollArea.Scrollbar)
const Thumb = ReactStyle.make(CodeBlockWebRecipe, { slot: "thumb" })(BaseScrollArea.Thumb)
const Expand = ReactStyle.make(CodeBlockWebRecipe, { slot: "expand" })("div")
const ExpandButton = ReactStyle.make(CodeBlockWebRecipe, { slot: "expandButton" })(BaseButton)

export const CodeBlockReact = ({
  code,
  files,
  title,
  language,
  lineNumbers,
  startLine = 1,
  marks,
  wrap,
  copy,
  collapsible,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  file: controlledFile,
  defaultFile = 0,
  onFileChange,
  onCopy,
  ...props
}: Recipe.Props<typeof CodeBlockWebRecipe> & {
  readonly code: string
  readonly files?: ReadonlyArray<CodeFile> | undefined
  readonly title?: string | undefined
  readonly language?: Language | undefined
  readonly lineNumbers?: boolean | undefined
  readonly startLine?: number | undefined
  readonly marks?: Readonly<Record<string, LineMark>> | undefined
  readonly wrap?: boolean | undefined
  readonly copy?: boolean | undefined
  readonly collapsible?: boolean | undefined
  readonly expanded?: boolean | undefined
  readonly defaultExpanded?: boolean | undefined
  readonly onExpandedChange?: ((expanded: boolean) => void) | undefined
  readonly file?: number | undefined
  readonly defaultFile?: number | undefined
  readonly onFileChange?: ((file: number) => void) | undefined
  readonly onCopy?: ((text: string) => void) | undefined
}) => {
  const [copied, setCopied] = useState(false)
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded)
  const [uncontrolledFile, setUncontrolledFile] = useState(defaultFile)
  const expanded = controlledExpanded ?? uncontrolledExpanded
  const fileIndex = controlledFile ?? uncontrolledFile
  useEffect(() => {
    if (!copied) {
      return undefined
    }
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])
  const file = files?.[fileIndex]
  const text = file?.code ?? code
  const lines = text.replace(/\n$/, "").split("\n")
  const floating = title === undefined && files === undefined
  const collapsed = collapsible === true && !expanded && lines.length > collapseAfter
  const pressCopy = () => {
    onCopy?.(text)
    navigator.clipboard.writeText(text).then(
      () => setCopied(true),
      () => undefined
    )
  }
  const copyLabel = Match.value(copied).pipe(
    Match.when(true, () => "Copied"),
    Match.orElse(() => "Copy")
  )
  const copyButton = Match.value(copy === false).pipe(
    Match.when(true, () => null),
    Match.orElse(() => (
      <Copy
        {...props}
        data-copied={flag(copied)}
        data-floating={flag(floating)}
        aria-label={copyLabel}
        title={copyLabel}
        onClick={pressCopy}
      >
        <Icon
          d={Match.value(copied).pipe(
            Match.when(true, () => checkPath),
            Match.orElse(() => copyPath)
          )}
        />
      </Copy>
    ))
  )
  const pre = (
    <Content {...props} data-wrap={flag(wrap === true)} data-collapsed={flag(collapsed)} dir="ltr" tabIndex={0}>
      <code>
        {lines.map((line, index) => {
          const number = startLine + index
          return (
            <Line key={index} {...props} data-mark={marks?.[String(number)]}>
              {Match.value(lineNumbers).pipe(
                Match.when(true, () => (
                  <LineNumber {...props} aria-hidden="true">
                    {String(number)}
                  </LineNumber>
                )),
                Match.orElse(() => null)
              )}
              {Match.value(line === "").pipe(
                Match.when(true, () => " "),
                Match.orElse(() =>
                  mapCodeToHighlightTokens({ code: line, language: file?.language ?? language ?? "ts" }).map(
                    ([kind, token], tokenIndex) =>
                      Match.value(kind === "plain").pipe(
                        Match.when(true, () => token),
                        Match.orElse(() => (
                          <Token key={tokenIndex} {...props} data-token={kind}>
                            {token}
                          </Token>
                        ))
                      )
                  )
                )
              )}
            </Line>
          )
        })}
      </code>
    </Content>
  )
  return (
    <Root {...props}>
      {Match.value(floating).pipe(
        Match.when(true, () => copyButton),
        Match.orElse(() => (
          <Header {...props}>
            {Match.value(files).pipe(
              Match.when(undefined, () => <Title {...props}>{title ?? ""}</Title>),
              Match.orElse((list) => (
                <Tabs {...props} role="tablist" aria-label="Files">
                  {list.map((entry, index) => (
                    <Tab
                      key={entry.name}
                      {...props}
                      role="tab"
                      aria-selected={index === fileIndex}
                      onClick={() => {
                        setUncontrolledFile(index)
                        onFileChange?.(index)
                      }}
                    >
                      {entry.name}
                    </Tab>
                  ))}
                </Tabs>
              ))
            )}
            {copyButton}
          </Header>
        ))
      )}
      {Match.value(collapsed || wrap === true).pipe(
        Match.when(true, () => pre),
        Match.orElse(() => (
          <Scroll {...props}>
            <BaseScrollArea.Viewport>
              <BaseScrollArea.Content>{pre}</BaseScrollArea.Content>
            </BaseScrollArea.Viewport>
            <Scrollbar {...props} orientation="horizontal">
              <Thumb {...props} />
            </Scrollbar>
            <Scrollbar {...props}>
              <Thumb {...props} />
            </Scrollbar>
          </Scroll>
        ))
      )}
      {Match.value(collapsed).pipe(
        Match.when(true, () => (
          <Expand {...props}>
            <ExpandButton
              {...props}
              aria-expanded="false"
              onClick={() => {
                setUncontrolledExpanded(true)
                onExpandedChange?.(true)
              }}
            >
              View code
            </ExpandButton>
          </Expand>
        )),
        Match.orElse(() => null)
      )}
      <span
        aria-live="polite"
        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)" }}
      >
        {Match.value(copied).pipe(
          Match.when(true, () => "Copied"),
          Match.orElse(() => "")
        )}
      </span>
    </Root>
  )
}
