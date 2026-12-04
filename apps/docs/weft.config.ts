import * as WeftConfig from "@weft/cli/weft-config"
import { astryx } from "@weft/theme-astryx"
import { anthropic } from "@weft/theme-anthropic"
import { linear } from "@weft/theme-linear"
import { notion } from "@weft/theme-notion"
import { posthog } from "@weft/theme-posthog"
import { whop } from "@weft/theme-whop"
import { clay } from "@weft/theme-clay"
import { hq } from "@weft/theme-hq"
import { stripe } from "@weft/theme-stripe"
import { granola } from "@weft/theme-granola"
import { lovable } from "@weft/theme-lovable"
import { mercury } from "@weft/theme-mercury"
import { ramp } from "@weft/theme-ramp"
import { grok } from "@weft/theme-grok"
import { wisprFlow } from "@weft/theme-wispr-flow"
import { shadcn } from "@weft/theme-shadcn"

export default WeftConfig.make({
  themes: [
    shadcn,
    astryx,
    anthropic,
    linear,
    notion,
    posthog,
    whop,
    clay,
    hq,
    stripe,
    granola,
    lovable,
    mercury,
    ramp,
    grok,
    wisprFlow
  ],
  loom: {
    include: ["../../packages/components/src/**/*.loom.ts", "../../packages/components/src/**/*.loom.tsx"]
  }
})
