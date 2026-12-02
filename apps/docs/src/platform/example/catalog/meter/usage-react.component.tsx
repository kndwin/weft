import { MeterReact } from "@weft/components/meter-react"
import { VStackReact } from "@weft/components/stack-react"

export const title = "Usage"
export const order = 1

export const StorageUsage = ({
  usedGb = 37,
  totalGb = 50
}: {
  usedGb?: number
  totalGb?: number
}) => (
  <VStackReact gap="4" style={{ width: "20rem" }}>
    <MeterReact
      label="Storage"
      value={usedGb}
      max={totalGb}
      valueText={`${usedGb} GB of ${totalGb} GB`}
    />
    <MeterReact label="Seats" value={64} />
  </VStackReact>
)
