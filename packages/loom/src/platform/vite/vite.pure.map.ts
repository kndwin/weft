import { Match } from "effect"
import type { MapGlobToRegExpInput } from "./vite.schema.ts"

const anyFolders = "@@ANY@@"

const mapTextToEscaped = ({ text }: { readonly text: string }) => text.replace(/[.+^${}()|[\]\\]/g, "\\$&")

const mapSegmentToPattern = ({ segment }: { readonly segment: string }) =>
  Match.value(segment).pipe(
    Match.when("**", () => anyFolders),
    Match.orElse((plain) => mapTextToEscaped({ text: plain }).replace(/\*/g, "[^/]*").replace(/\?/g, "[^/]"))
  )

export const mapGlobToRegExp = ({ glob }: MapGlobToRegExpInput) =>
  new RegExp(
    `^${glob
      .split("/")
      .map((segment) => mapSegmentToPattern({ segment }))
      .join("/")
      .replaceAll(`${anyFolders}/`, "(?:.*/)?")
      .replace(new RegExp(`/${anyFolders}$`), "(?:/.*)?")}$`
  )
