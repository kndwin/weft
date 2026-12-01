import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { DeviceFrameWebRecipe } from "./device-frame.component.recipe.web.ts"

const Root = ReactStyle.make(DeviceFrameWebRecipe)("figure")
const Frame = ReactStyle.make(DeviceFrameWebRecipe, { slot: "frame" })("div")
const Chrome = ReactStyle.make(DeviceFrameWebRecipe, { slot: "chrome" })("div")
const Dot = ReactStyle.make(DeviceFrameWebRecipe, { slot: "dot" })("span")
const Address = ReactStyle.make(DeviceFrameWebRecipe, { slot: "address" })("span")
const Notch = ReactStyle.make(DeviceFrameWebRecipe, { slot: "notch" })("span")
const Status = ReactStyle.make(DeviceFrameWebRecipe, { slot: "status" })("div")
const Screen = ReactStyle.make(DeviceFrameWebRecipe, { slot: "screen" })("div")
const Bar = ReactStyle.make(DeviceFrameWebRecipe, { slot: "bar" })("span")
const Caption = ReactStyle.make(DeviceFrameWebRecipe, { slot: "caption" })("figcaption")

export const DeviceFrameReact = ({
  label,
  caption,
  address,
  children,
  device
}: Recipe.Props<typeof DeviceFrameWebRecipe> & {
  readonly label: string
  readonly caption?: ReactNode
  readonly address?: string | undefined
  readonly children?: ReactNode
}) => {
  const time = Match.value(device).pipe(
    Match.when("android", () => "12:30"),
    Match.orElse(() => "9:41")
  )
  return (
    <Root device={device}>
      <Frame device={device} role="group" aria-label={label}>
        <Chrome device={device} aria-hidden="true">
          <Dot device={device} />
          <Dot device={device} />
          <Dot device={device} />
          {Match.value(address).pipe(
            Match.when(undefined, () => null),
            Match.orElse((text) => <Address device={device}>{text}</Address>)
          )}
        </Chrome>
        <Notch device={device} aria-hidden="true" />
        <Status device={device} aria-hidden="true">
          <span>{time}</span>
          <span>●●● ▮</span>
        </Status>
        <Screen device={device}>{children}</Screen>
        <Bar device={device} aria-hidden="true" />
      </Frame>
      {Match.value(caption).pipe(
        Match.when(undefined, () => null),
        Match.orElse((text) => <Caption device={device}>{text}</Caption>)
      )}
    </Root>
  )
}
