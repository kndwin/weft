import * as Loom from "@weft/loom/Loom"
import { HtmlLocator } from "@effect/ui/html/testing"
import { DateTime, Match } from "effect"
import { DateField } from "./date-field.component.ts"

const dateOf = (value: unknown) =>
  Match.value(value).pipe(
    Match.when(Match.string, (iso) => DateTime.makeUnsafe(iso)),
    Match.orElse(() => null)
  )

const isoOf = (date: DateTime.Utc | null) =>
  Match.value(date).pipe(
    Match.when(null, () => null),
    Match.orElse((day) => DateTime.formatIsoDateUtc(day))
  )

export const DateFieldLoom = Loom.make({
  title: "Date Field",
  args: { label: "Event date", value: null, locale: "en-US", disabled: false },
  render: (h, args) =>
    DateField(h, {
      label: args.label,
      locale: args.locale,
      disabled: args.disabled,
      value: dateOf(args.value),
      onCommit: ({ date }) => ({ value: isoOf(date) })
    }),

  scenarios: {
    "types a date": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "11/20/2026"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
    ],

    "clears the date": {
      args: { value: "2026-11-12" },
      steps: [
        (root: HTMLElement) => HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), ""),
        (root: HTMLElement) =>
          HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
      ]
    },

    "types a date that does not exist": [
      (root: HTMLElement) =>
        HtmlLocator.type(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "02/30/2026"),
      (root: HTMLElement) =>
        HtmlLocator.keydown(HtmlLocator.getByRole(root, "textbox", { name: "Event date" }), "Enter")
    ]
  }
})
