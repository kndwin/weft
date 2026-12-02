import { FieldReact } from "@weft/components/field-react"
import { InputReact } from "@weft/components/input-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const ProfileForm = () => {
  const [name, setName] = useState("Ada Lovelace")
  const [email, setEmail] = useState("ada@")
  const [search, setSearch] = useState("")
  const emailInvalid = !email.includes(".")
  return (
    <VStackReact gap="4" style={{ maxWidth: "20rem" }}>
      <FieldReact
        label="Name"
        description="Shown on your public profile."
        value={name}
        onValueChange={setName}
      />
      <FieldReact
        label="Email"
        type="email"
        value={email}
        invalid={emailInvalid}
        error="Enter a full email address."
        onValueChange={setEmail}
      />
      <FieldReact label="Username" value="ada" disabled />
      <InputReact
        label="Search"
        placeholder="Search…"
        value={search}
        onValueChange={setSearch}
      />
    </VStackReact>
  )
}
