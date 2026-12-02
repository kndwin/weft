import { AvatarReact } from "@weft/components/avatar-react"
import { ButtonReact } from "@weft/components/button-react"
import { FieldReact } from "@weft/components/field-react"
import { SectionReact } from "@weft/components/section-react"
import { SeparatorReact } from "@weft/components/separator-react"
import {
  HStackReact,
  StackItemReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { ToggleGroupReact } from "@weft/components/toggle-group-react"
import { useState } from "react"

export const title = "Inbox with reading pane"
export const order = 1

const initialMessages = [
  {
    id: "1",
    from: "Grace Hopper",
    subject: "Compiler review on Thursday",
    body: "Could you look over the new parser before Thursday? I left notes on the error recovery path.",
    time: "09:41",
    unread: true
  },
  {
    id: "2",
    from: "Alan Turing",
    subject: "Re: Q4 planning",
    body: "Agreed on the roadmap. Let's move the theme builder up and push the chart work to January.",
    time: "08:15",
    unread: true
  },
  {
    id: "3",
    from: "Katherine Johnson",
    subject: "Launch window numbers",
    body: "Attached are the final trajectory tables. The second window has a much wider margin.",
    time: "Yesterday",
    unread: false
  },
  {
    id: "4",
    from: "Margaret Hamilton",
    subject: "Release notes draft",
    body: "First pass at the release notes is up. Mostly the rename and the new templates.",
    time: "Mon",
    unread: false
  }
]

export const InboxMessages = () => {
  const [messages, setMessages] = useState(initialMessages)
  const [query, setQuery] = useState("")
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>("1")
  const [reply, setReply] = useState("")
  const [sent, setSent] = useState<Array<string>>([])
  const search = query.toLowerCase()
  const shown = messages.filter(
    (m) =>
      (!unreadOnly || m.unread) &&
      (m.from.toLowerCase().includes(search) ||
        m.subject.toLowerCase().includes(search))
  )
  const unreadCount = messages.filter((m) => m.unread).length
  const selected = messages.find((m) => m.id === selectedId)
  const open = (id: string) => {
    setSelectedId(id)
    setReply("")
    setMessages(
      messages.map((m) => ({ ...m, unread: m.unread && m.id !== id }))
    )
  }
  const toggleRead = () =>
    setMessages(
      messages.map((m) => ({
        ...m,
        unread: m.unread !== (m.id === selectedId)
      }))
    )
  const archive = () => {
    setMessages(messages.filter((m) => m.id !== selectedId))
    setSelectedId(null)
  }
  const send = () => {
    if (reply.trim() === "") {
      return
    }
    setSent([...sent, reply])
    setReply("")
  }
  return (
    <HStackReact gap="4" align="start" wrap style={{ width: "100%" }}>
      <StackItemReact grow style={{ flexBasis: "16rem" }}>
        <SectionReact as="div" surface="card" pad="3" gap="3">
          <HStackReact justify="between" align="center" gap="2">
            <TextReact as="h2" size="4" weight="semibold">
              Inbox
            </TextReact>
            <TextReact size="1" tone="muted">
              {unreadCount} unread
            </TextReact>
          </HStackReact>
          <FieldReact
            label="Search"
            placeholder="Sender or subject"
            value={query}
            onValueChange={setQuery}
          />
          <ToggleGroupReact
            label="Show"
            size="1"
            items={[{ value: "unread", label: "Unread only" }]}
            value={(unreadOnly && ["unread"]) || []}
            onValueChange={(value) => setUnreadOnly(value.includes("unread"))}
          />
          {shown.length === 0 && (
            <TextReact as="p" size="2" tone="muted">
              No messages match.
            </TextReact>
          )}
          {shown.length > 0 && (
            <VStackReact gap="1" role="list" aria-label="Messages">
              {shown.map((m) => (
                <ButtonReact
                  key={m.id}
                  tone="ghost"
                  fill
                  pressed={m.id === selectedId}
                  onClick={() => open(m.id)}
                >
                  <HStackReact
                    as="span"
                    gap="3"
                    align="center"
                    style={{ width: "100%", textAlign: "left" }}
                  >
                    <AvatarReact name={m.from} size="1" />
                    <StackItemReact as="span" grow style={{ minWidth: 0 }}>
                      <VStackReact as="span" gap="0">
                        <TextReact
                          size="2"
                          weight={(m.unread && "semibold") || "regular"}
                          truncate
                        >
                          {m.from}
                        </TextReact>
                        <TextReact size="1" tone="muted" truncate>
                          {m.subject}
                        </TextReact>
                      </VStackReact>
                    </StackItemReact>
                    <VStackReact as="span" gap="1" align="end">
                      <TextReact size="1" tone="muted">
                        {m.time}
                      </TextReact>
                      {m.unread && (
                        <TextReact size="1" tone="accent" aria-label="Unread">
                          ●
                        </TextReact>
                      )}
                    </VStackReact>
                  </HStackReact>
                </ButtonReact>
              ))}
            </VStackReact>
          )}
        </SectionReact>
      </StackItemReact>
      <StackItemReact grow style={{ flexBasis: "20rem" }}>
        <SectionReact as="article" surface="card" pad="4" gap="4">
          {!selected && (
            <TextReact as="p" tone="muted">
              Pick a message to read it.
            </TextReact>
          )}
          {selected && (
            <>
              <HStackReact justify="between" align="start" gap="3" wrap>
                <HStackReact gap="3" align="center">
                  <AvatarReact name={selected.from} />
                  <VStackReact gap="0">
                    <TextReact weight="semibold">{selected.from}</TextReact>
                    <TextReact size="1" tone="muted">
                      {selected.time}
                    </TextReact>
                  </VStackReact>
                </HStackReact>
                <HStackReact gap="2">
                  <ButtonReact size="1" onClick={toggleRead}>
                    {(selected.unread && "Mark read") || "Mark unread"}
                  </ButtonReact>
                  <ButtonReact size="1" tone="danger" onClick={archive}>
                    Archive
                  </ButtonReact>
                </HStackReact>
              </HStackReact>
              <TextReact as="h3" size="4" weight="semibold">
                {selected.subject}
              </TextReact>
              <TextReact as="p" size="2">
                {selected.body}
              </TextReact>
              {sent.map((text, index) => (
                <SectionReact
                  key={`sent-${index}`}
                  as="div"
                  surface="muted"
                  pad="3"
                  gap="1"
                >
                  <TextReact size="1" tone="muted">
                    You replied
                  </TextReact>
                  <TextReact as="p" size="2">
                    {text}
                  </TextReact>
                </SectionReact>
              ))}
              <SeparatorReact />
              <FieldReact
                label={`Reply to ${selected.from}`}
                placeholder="Write a reply"
                value={reply}
                onValueChange={setReply}
              />
              <HStackReact justify="end">
                <ButtonReact
                  tone="primary"
                  disabled={reply.trim() === ""}
                  onClick={send}
                >
                  Send
                </ButtonReact>
              </HStackReact>
            </>
          )}
        </SectionReact>
      </StackItemReact>
    </HStackReact>
  )
}
