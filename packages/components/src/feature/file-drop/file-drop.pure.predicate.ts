import { Array, Match } from "effect"
import type { IsFileAcceptedInput } from "./file-drop.schema.ts"

const isTokenMatch = ({
  name,
  mime,
  token
}: {
  readonly name: string
  readonly mime: string
  readonly token: string
}) =>
  Match.value(token).pipe(
    Match.when("*/*", () => true),
    Match.when(
      (value) => value.startsWith("."),
      (value) => name.endsWith(value)
    ),
    Match.when(
      () => mime === "",
      () => false
    ),
    Match.when(
      (value) => value.endsWith("/*"),
      (value) => mime.startsWith(value.slice(0, -1))
    ),
    Match.orElse((value) => mime === value)
  )

export const isFileAccepted = ({ file, accept }: IsFileAcceptedInput) => {
  const tokens = (accept ?? []).map((token) => token.trim().toLowerCase()).filter((token) => token !== "")
  const name = file.name.toLowerCase()
  const mime = (file.type.split(";", 1)[0] ?? "").trim().toLowerCase()
  return tokens.length === 0 || Array.some(tokens, (token) => isTokenMatch({ name, mime, token }))
}
