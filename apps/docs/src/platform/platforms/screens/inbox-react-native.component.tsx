import { AvatarReactNative } from "@weft/components/avatar-react-native"
import { ButtonReactNative } from "@weft/components/button-react-native"
import { FieldReactNative } from "@weft/components/field-react-native"
import { SectionReactNative } from "@weft/components/section-react-native"
import { SeparatorReactNative } from "@weft/components/separator-react-native"
import {
  HStackReactNative,
  StackItemReactNative,
  VStackReactNative
} from "@weft/components/stack-react-native"
import { TextReactNative } from "@weft/components/text-react-native"
import { ToggleGroupReactNative } from "@weft/components/toggle-group-react-native"
import type { Look } from "@weft/design-system/resolve-schema"
import { Fragment, useState } from "react"
import { Pressable } from "react-native"

const initialMessages = [
  {
    id: "1",
    from: "Grace Hopper",
    subject: "Compiler review on Thursday",
    body: "Could you look over the new parser before Thursday? I left notes on the error recovery path.",
    time: "09:41",
    received: "Today at 09:41",
    unread: false
  },
  {
    id: "2",
    from: "Alan Turing",
    subject: "Re: Q4 planning",
    body: "I moved the roadmap review to Friday so we can fold in the new usage numbers.",
    time: "08:15",
    received: "Today at 08:15",
    unread: true
  },
  {
    id: "3",
    from: "Katherine Johnson",
    subject: "Launch window numbers",
    body: "The trajectory checks out. Final numbers are attached for the launch review.",
    time: "Yesterday",
    received: "Yesterday",
    unread: false
  },
  {
    id: "4",
    from: "Margaret Hamilton",
    subject: "Release notes draft",
    body: "Here is the first draft of the release notes. Edits welcome before Monday.",
    time: "Mon",
    received: "Monday",
    unread: false
  }
]

type Message = (typeof initialMessages)[number]

const getWeight = (unread: boolean) => (unread && "semibold") || "regular"

const Row = ({
  look,
  message
}: {
  readonly look: Look
  readonly message: Message
}) => (
  <HStackReactNative look={look} gap="3" padY="1">
    <AvatarReactNative look={look} name={message.from} size="2" />
    <StackItemReactNative look={look} even>
      <VStackReactNative look={look} gap="1">
        <HStackReactNative look={look} align="stretch" justify="between">
          <TextReactNative
            look={look}
            size="2"
            weight={getWeight(message.unread)}
          >
            {message.from}
          </TextReactNative>
          <TextReactNative look={look} size="1" tone="muted">
            {message.time}
          </TextReactNative>
        </HStackReactNative>
        <HStackReactNative look={look} align="stretch" justify="between">
          <TextReactNative look={look} size="1" tone="muted">
            {message.subject}
          </TextReactNative>
          <TextReactNative look={look} size="1" tone="accent">
            {(message.unread && "●") || " "}
          </TextReactNative>
        </HStackReactNative>
      </VStackReactNative>
    </StackItemReactNative>
  </HStackReactNative>
)

const Reader = ({
  look,
  message,
  reply,
  onArchive
}: {
  readonly look: Look
  readonly message: Message | undefined
  readonly reply: string
  readonly onArchive: () => void
}) => {
  if (message === undefined) {
    return (
      <TextReactNative look={look} size="2" tone="muted">
        No message open.
      </TextReactNative>
    )
  }
  return (
    <>
      <HStackReactNative look={look} gap="3">
        <AvatarReactNative look={look} name={message.from} />
        <StackItemReactNative look={look} grow>
          <TextReactNative look={look} weight="semibold">
            {message.from}
          </TextReactNative>
          <TextReactNative look={look} size="1" tone="muted">
            {message.received}
          </TextReactNative>
        </StackItemReactNative>
      </HStackReactNative>
      <TextReactNative look={look} size="4" weight="semibold">
        {message.subject}
      </TextReactNative>
      <TextReactNative look={look} size="2">
        {message.body}
      </TextReactNative>
      <SeparatorReactNative look={look} />
      <FieldReactNative
        look={look}
        label={`Reply to ${message.from}`}
        value={reply}
        focused
      />
      <HStackReactNative look={look} gap="2" align="stretch" justify="end">
        <ButtonReactNative
          look={look}
          tone="danger"
          size="1"
          label="Archive"
          onPress={onArchive}
        />
        <ButtonReactNative look={look} tone="primary" size="1" label="Send" />
      </HStackReactNative>
    </>
  )
}

export const Inbox = ({ look }: { readonly look: Look }) => {
  const [messages, setMessages] = useState(initialMessages)
  const [opened, setOpened] = useState("1")
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [reply, setReply] = useState("Happy to, tomorrow at 10?")
  const unreadCount = messages.filter((message) => message.unread).length
  const visible = messages.filter((message) => !unreadOnly || message.unread)
  const open = (id: string) => {
    setOpened(id)
    setReply((id === opened && reply) || "")
    setMessages(
      messages.map(
        (message) =>
          (message.id === id && { ...message, unread: false }) || message
      )
    )
  }
  const archive = () => {
    const rest = messages.filter((message) => message.id !== opened)
    setMessages(rest)
    setOpened(rest[0]?.id ?? "")
    setReply("")
  }
  return (
    <VStackReactNative look={look} gap="4">
      <HStackReactNative look={look} align="end" justify="between">
        <TextReactNative look={look} size="6" weight="semibold">
          Inbox
        </TextReactNative>
        <TextReactNative look={look} size="1" tone="muted">
          {`${unreadCount} unread`}
        </TextReactNative>
      </HStackReactNative>
      <FieldReactNative
        look={look}
        value=""
        placeholder="Search sender or subject"
      />
      <ToggleGroupReactNative
        look={look}
        label="Show"
        size="1"
        value={(unreadOnly && ["unread"]) || []}
        items={[{ value: "unread", label: "Unread only" }]}
        onValueChange={(value) => setUnreadOnly(value.includes("unread"))}
      />
      <SectionReactNative look={look} surface="card" pad="3" gap="2">
        {visible.map((message, index) => (
          <Fragment key={message.id}>
            {index > 0 && <SeparatorReactNative look={look} />}
            <Pressable onPress={() => open(message.id)}>
              <Row look={look} message={message} />
            </Pressable>
          </Fragment>
        ))}
      </SectionReactNative>
      <SectionReactNative look={look} surface="card" pad="4" gap="3">
        <Reader
          look={look}
          message={messages.find((message) => message.id === opened)}
          reply={reply}
          onArchive={archive}
        />
      </SectionReactNative>
    </VStackReactNative>
  )
}
