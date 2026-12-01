import * as RuleLint from "@kndwin/reed/RuleLint"

export const NamedLoomLint = RuleLint.make({
  id: "named-loom",
  message:
    "A *.loom.ts file exports its Looms by name, `export const SelectLoom = Loom.make({ … })` or `export const SelectReactLoom = LoomReact.make({ … })`, and has no default export.",
  pattern: {
    kind: "program",
    any: [
      { has: { kind: "export_statement", regex: "^export default" } },
      { not: { has: { kind: "export_statement", regex: "^export const \\w+Loom = Loom(React)?\\.make\\(" } } }
    ]
  }
})
