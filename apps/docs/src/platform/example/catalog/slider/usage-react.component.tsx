import { SliderReact } from "@weft/components/slider-react"
import { HStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const VolumeControl = () => {
  const [volume, setVolume] = useState(40)
  return (
    <HStackReact gap="3" style={{ width: "18rem" }}>
      <TextReact size="2">Volume</TextReact>
      <SliderReact
        label="Volume"
        min={0}
        max={100}
        step={5}
        value={volume}
        onValueChange={setVolume}
        style={{ flex: 1 }}
      />
      <TextReact size="2" tone="muted">
        {volume}%
      </TextReact>
    </HStackReact>
  )
}
