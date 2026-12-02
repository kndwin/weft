import type { TourModel, TourStep } from "./tour.schema.ts"

export const initialTour: TourModel = { step: 0, theme: "shadcn", mode: "light", presses: 0 }

export const tourSteps: ReadonlyArray<TourStep> = [
  {
    title: "One recipe",
    text: "A component's look is a recipe: typed styles against a token contract, with variants for tone and size. It knows no engine, and the web gets it as static CSS at build time."
  },
  {
    title: "Every platform",
    text: "A small override per platform, and the same recipe renders in the browser, in a terminal and on iOS and Android. Same tones, same sizes, same props."
  },
  {
    title: "Swap the theme",
    text: "Themes fill the token contract. Pick another one, or flip the mode, and every component follows on every platform. Nothing in the recipe changes."
  },
  {
    title: "Your renderer",
    text: "Use it from Effect UI or React. Either way the component takes props only, typed from the recipe's variants, and the files are copied into your app to own."
  }
]

export const themeConfigCode = `import * as WeftConfig from "@weft/cli/weft-config"
import { astryx } from "@weft/theme-astryx"
import { shadcn } from "@weft/theme-shadcn"

export default WeftConfig.make({ themes: [shadcn, astryx] })`

export const effectUiUsage = `import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"

export const Actions = (h: Html.H<Msg>) =>
  HStack(h.div, { gap: "2" }).children(
    Button(h, { tone: "primary", onPress: Msg.Saved(), children: "Save" }),
    Button(h, { tone: "neutral", children: "Cancel" }),
    Button(h, { tone: "danger", children: "Delete" })
  )`

export const reactUsage = `import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"

export const Actions = ({ onSave }: { onSave: () => void }) => (
  <HStack gap="2">
    <Button tone="primary" onClick={onSave}>Save</Button>
    <Button tone="neutral">Cancel</Button>
    <Button tone="danger">Delete</Button>
  </HStack>
)`
