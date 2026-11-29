import type { Specimen } from "../../../platforms/platforms.schema.ts"

export const specimens: ReadonlyArray<Specimen> = [
  {
    label: "Docs sections",
    links: [
      { href: "/", label: "Introduction" },
      {
        href: "/components/navigation-menu",
        label: "Components",
        active: true
      },
      { href: "/tokens", label: "Tokens" }
    ]
  }
]
