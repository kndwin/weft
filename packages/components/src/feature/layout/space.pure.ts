import type { PortableDecl } from "@weft/design-system/rule"
import * as Style from "@weft/design-system/style"
import * as Tokens from "../../platform/token/contract.token.ts"
import type { ComposeSpaceVariantsInput } from "./space.schema.ts"

type Length = NonNullable<PortableDecl["gap"]>

export const composeSpaceVariants = ({ property }: ComposeSpaceVariantsInput) => {
  const getRoot = (value: Length) => ({ root: { [property]: value } as PortableDecl })
  return {
    "0": getRoot(Style.Length.Zero),
    "1": getRoot(Tokens.Spacing({ value: 1 })),
    "2": getRoot(Tokens.Spacing({ value: 2 })),
    "3": getRoot(Tokens.Spacing({ value: 3 })),
    "4": getRoot(Tokens.Spacing({ value: 4 })),
    "6": getRoot(Tokens.Spacing({ value: 6 })),
    "8": getRoot(Tokens.Spacing({ value: 8 })),
    "12": getRoot(Tokens.Spacing({ value: 12 }))
  }
}
