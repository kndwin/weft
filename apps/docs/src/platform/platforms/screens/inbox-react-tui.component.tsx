import { useKeyboard } from "@opentui/react"
import { AvatarReactTui } from "@weft/components/avatar-react-tui"
import { ButtonReactTui } from "@weft/components/button-react-tui"
import { FieldReactTui } from "@weft/components/field-react-tui"
import { NavigationMenuReactTui } from "@weft/components/navigation-menu-react-tui"
import { SectionReactTui } from "@weft/components/section-react-tui"
import { SeparatorReactTui } from "@weft/components/separator-react-tui"
import {
  HStackReactTui,
  StackItemReactTui,
  VStackReactTui
} from "@weft/components/stack-react-tui"
import { TextReactTui } from "@weft/components/text-react-tui"
import type { Look } from "@weft/engine-tui/styles-schema"
import { useState } from "react"

const initialMessages = [
  {
    id: "1",
    from: "Grace Hopper",
    subject: "Compiler review on Thursday",
    body: "Could you look over the new parser before Thursday? I left notes on the error recovery path.",
    time: "09:41",
    unread: false
  },
  {
    id: "2",
    from: "Alan Turing",
    subject: "Re: Q4 planning",
    body: "I moved the roadmap review to Friday so we can fold in the new usage numbers.",
    time: "08:15",
    unread: true
  },
  {
    id: "3",
    from: "Katherine Johnson",
    subject: "Launch window numbers",
    body: "The trajectory checks out. Final numbers are attached for the launch review.",
    time: "Yesterday",
    unread: false
  },
  {
    id: "4",
    from: "Margaret Hamilton",
    subject: "Release notes draft",
    body: "Here is the first draft of the release notes. Edits welcome before Monday.",
    time: "Mon",
    unread: false
  }
]

type Message = (typeof initialMessages)[number]

const getGlyph = (on: boolean, glyph: string) => (on && glyph) || " "

const getWeight = (unread: boolean) => (unread && "semibold") || "regular"

const moveSelection = (
  messages: ReadonlyArray<Message>,
  selected: string,
  step: number
) => {
  const ids = messages.map((message) => message.id)
  const index = ids.indexOf(selected) + step
  return ids[Math.min(Math.max(index, 0), ids.length - 1)] ?? selected
}

const Row = ({
  look,
  message,
  selected
}: {
  readonly look: Look
  readonly message: Message
  readonly selected: boolean
}) => (
  <HStackReactTui look={look} gap="2" align="stretch">
    <TextReactTui look={look} tone="accent" weight="semibold">
      {getGlyph(selected, "▌")}
    </TextReactTui>
    <StackItemReactTui look={look} grow>
      <HStackReactTui look={look} align="stretch" justify="between">
        <TextReactTui look={look} weight={getWeight(message.unread)}>
          {message.from}
        </TextReactTui>
        <TextReactTui look={look} tone="muted">
          {message.time}
        </TextReactTui>
      </HStackReactTui>
      <HStackReactTui look={look} align="stretch" justify="between">
        <TextReactTui look={look} tone="muted">
          {message.subject}
        </TextReactTui>
        <TextReactTui look={look} tone="accent">
          {getGlyph(message.unread, "●")}
        </TextReactTui>
      </HStackReactTui>
    </StackItemReactTui>
  </HStackReactTui>
)

const Reader = ({
  look,
  message,
  reply
}: {
  readonly look: Look
  readonly message: Message | undefined
  readonly reply: string
}) => {
  if (message === undefined) {
    return (
      <TextReactTui look={look} tone="muted">
        No message open.
      </TextReactTui>
    )
  }
  return (
    <>
      <HStackReactTui look={look} gap="2">
        <AvatarReactTui look={look} name={message.from} size="1" />
        <StackItemReactTui look={look} grow>
          <HStackReactTui look={look} align="stretch" justify="between">
            <TextReactTui look={look} weight="semibold">
              {message.from}
            </TextReactTui>
            <TextReactTui look={look} tone="muted">
              {message.time}
            </TextReactTui>
          </HStackReactTui>
        </StackItemReactTui>
      </HStackReactTui>
      <TextReactTui look={look} weight="semibold">
        {message.subject}
      </TextReactTui>
      <TextReactTui look={look}>{message.body}</TextReactTui>
      <SeparatorReactTui look={look} />
      <FieldReactTui
        look={look}
        label={`Reply to ${message.from}`}
        value={reply}
        focused
      />
      <HStackReactTui look={look} gap="2" align="stretch" justify="end">
        <ButtonReactTui look={look} tone="ghost" label="Mark unread" />
        <ButtonReactTui look={look} tone="danger" label="Archive" />
        <ButtonReactTui look={look} tone="primary" label="Send" />
      </HStackReactTui>
    </>
  )
}

export const Inbox = ({ look }: { readonly look: Look }) => {
  const [messages, setMessages] = useState(initialMessages)
  const [selected, setSelected] = useState("1")
  const [opened, setOpened] = useState("1")
  const [reply, setReply] = useState("Happy to, tomorrow at 10?")
  const unreadCount = messages.filter((message) => message.unread).length
  const open = () => {
    setOpened(selected)
    setReply((selected === opened && reply) || "")
    setMessages(
      messages.map(
        (message) =>
          (message.id === selected && { ...message, unread: false }) || message
      )
    )
  }
  const archive = () => {
    const rest = messages.filter((message) => message.id !== opened)
    const next = rest[0]?.id ?? ""
    setMessages(rest)
    setOpened(next)
    setSelected(next)
    setReply("")
  }
  useKeyboard((key) => {
    if (key.name === "j" || key.name === "down") {
      setSelected(moveSelection(messages, selected, 1))
    }
    if (key.name === "k" || key.name === "up") {
      setSelected(moveSelection(messages, selected, -1))
    }
    if (key.name === "return") {
      open()
    }
    if (key.name === "a") {
      archive()
    }
  })
  return (
    <StackItemReactTui look={look} fill>
      <VStackReactTui look={look} gap="2">
        <HStackReactTui look={look} gap="2" align="start">
          <StackItemReactTui look={look} size="panel">
            <SectionReactTui look={look} surface="card" pad="3" gap="2">
              <HStackReactTui look={look} align="stretch" justify="between">
                <TextReactTui look={look} weight="semibold">
                  Inbox
                </TextReactTui>
                <TextReactTui look={look} tone="muted">
                  {`${unreadCount} unread`}
                </TextReactTui>
              </HStackReactTui>
              <FieldReactTui
                look={look}
                value=""
                placeholder="/ sender or subject"
              />
              <NavigationMenuReactTui
                look={look}
                label="Show"
                links={[
                  { href: "all", label: "All", active: true },
                  { href: "unread", label: "Unread only" }
                ]}
              />
              {messages.map((message) => (
                <Row
                  key={message.id}
                  look={look}
                  message={message}
                  selected={message.id === selected}
                />
              ))}
            </SectionReactTui>
          </StackItemReactTui>
          <StackItemReactTui look={look} even>
            <SectionReactTui look={look} surface="card" pad="3" gap="2">
              <Reader
                look={look}
                message={messages.find((message) => message.id === opened)}
                reply={reply}
              />
            </SectionReactTui>
          </StackItemReactTui>
        </HStackReactTui>
        <HStackReactTui look={look} align="stretch" justify="between">
          <TextReactTui look={look} tone="muted">
            {"j/k move  ⏎ open  a archive  ctrl+c quit"}
          </TextReactTui>
          <TextReactTui look={look} tone="muted">
            {`${messages.length} messages`}
          </TextReactTui>
        </HStackReactTui>
      </VStackReactTui>
    </StackItemReactTui>
  )
}
