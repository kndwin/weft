import { AccordionReact } from "@weft/components/accordion-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const Faq = () => {
  const [open, setOpen] = useState<Array<string>>(["themes"])
  return (
    <AccordionReact
      value={open}
      onValueChange={setOpen}
      items={[
        {
          value: "themes",
          title: "Can I write my own theme?",
          content: (
            <TextReact as="p">
              Yes. A theme fills in every token of the contract.
            </TextReact>
          )
        },
        {
          value: "engine",
          title: "Does it need a runtime stylesheet?",
          content: (
            <TextReact as="p">
              No. Styles compile to static CSS at build time.
            </TextReact>
          )
        }
      ]}
    />
  )
}
