import { Tokens } from "@weft/components/tokens"
import * as Theme from "@weft/design-system/theme"
import { Layer } from "effect"
import { ButtonNativeRecipe } from "./platform/button/button.component.recipe.native.ts"
import { ButtonTuiRecipe } from "./platform/button/button.component.recipe.tui.ts"
import { InputWebRecipe } from "./platform/input/input.component.recipe.web.ts"
import { InputNativeRecipe } from "./platform/input/input.component.recipe.native.ts"
import { InputTuiRecipe } from "./platform/input/input.component.recipe.tui.ts"
import { CheckboxWebRecipe } from "./platform/checkbox/checkbox.component.recipe.web.ts"
import { CheckboxNativeRecipe } from "./platform/checkbox/checkbox.component.recipe.native.ts"
import { CheckboxTuiRecipe } from "./platform/checkbox/checkbox.component.recipe.tui.ts"
import { ButtonWebRecipe } from "./platform/button/button.component.recipe.web.ts"

export const linear = Theme.make(Tokens, {
  name: "linear",
  recipes: [
    ButtonWebRecipe,
    ButtonNativeRecipe,
    ButtonTuiRecipe,
    InputWebRecipe,
    InputNativeRecipe,
    InputTuiRecipe,
    CheckboxWebRecipe,
    CheckboxNativeRecipe,
    CheckboxTuiRecipe
  ],
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Gray, {
      1: "#fcfcfd",
      2: "#f5f6f8",
      3: "#ebedef",
      4: "#e2e5e8",
      5: "#dbdde2",
      6: "#d3d6db",
      7: "#c7cbd1",
      8: "#b2b8c1",
      9: "#858a93",
      10: "#7a7f88",
      11: "#5c6067",
      12: "#1d2024"
    }),
    Layer.succeed(Tokens.Accent, {
      1: "#fafafb",
      2: "#f4f5fb",
      3: "#ebeef9",
      4: "#e0e5fa",
      5: "#d2dafa",
      6: "#c2ccf6",
      7: "#adb9ed",
      8: "#919ee2",
      9: "#5e6ad2",
      10: "#535ebd",
      11: "#4c56b5",
      12: "#262c5b",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.Danger, {
      1: "#fffcfc",
      2: "#fff7f7",
      3: "#feebec",
      4: "#ffdbdc",
      5: "#ffcdce",
      6: "#fdbdbe",
      7: "#f4a9aa",
      8: "#eb8e90",
      9: "#e5484d",
      10: "#dc3e42",
      11: "#ce2c31",
      12: "#641723",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.Blue, {
      1: "#fbfdff",
      2: "#f4faff",
      3: "#e6f4fe",
      4: "#d5efff",
      5: "#c2e5ff",
      6: "#acd8fc",
      7: "#8ec8f6",
      8: "#5eb1ef",
      9: "#0090ff",
      10: "#0588f0",
      11: "#0d74ce",
      12: "#113264",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.Green, {
      1: "#fbfefc",
      2: "#f4fbf6",
      3: "#e6f6eb",
      4: "#d6f1df",
      5: "#c4e8d1",
      6: "#adddc0",
      7: "#8eceaa",
      8: "#5bb98b",
      9: "#30a46c",
      10: "#2b9a66",
      11: "#218358",
      12: "#193b2d",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.Amber, {
      1: "#fefdfb",
      2: "#fefbe9",
      3: "#fff7c2",
      4: "#ffee9c",
      5: "#fbe577",
      6: "#f3d673",
      7: "#e9c162",
      8: "#e2a336",
      9: "#ffc53d",
      10: "#ffba18",
      11: "#ab6400",
      12: "#4f3422",
      contrast: "#21201c"
    }),
    Layer.succeed(Tokens.Rose, {
      1: "#fffcfd",
      2: "#fef7f9",
      3: "#ffe9f0",
      4: "#fedce7",
      5: "#facedd",
      6: "#f3bed1",
      7: "#eaacc3",
      8: "#e093b2",
      9: "#e93d82",
      10: "#df3478",
      11: "#cb1d63",
      12: "#621639",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.BlackA, {
      1: "rgba(0,0,0,0.05)",
      2: "rgba(0,0,0,0.1)",
      3: "rgba(0,0,0,0.15)",
      4: "rgba(0,0,0,0.2)",
      5: "rgba(0,0,0,0.3)",
      6: "rgba(0,0,0,0.4)",
      7: "rgba(0,0,0,0.5)",
      8: "rgba(0,0,0,0.6)",
      9: "rgba(0,0,0,0.7)",
      10: "rgba(0,0,0,0.8)",
      11: "rgba(0,0,0,0.9)",
      12: "rgba(0,0,0,0.95)"
    }),
    Layer.succeed(Tokens.Spacing, {
      "1": "0.25rem",
      "2": "0.5rem",
      "3": "0.75rem",
      "4": "1rem",
      "6": "1.5rem",
      "8": "2rem",
      "12": "3rem"
    }),
    Layer.succeed(Tokens.Size, {
      control1: 28,
      control2: 32,
      avatar1: 24,
      avatar2: 32,
      avatar3: 40,
      header: 56,
      sidebar: 248,
      panel: 360,
      content: 840,
      column: 280,
      check: 18,
      switchWidth: 36,
      switchHeight: 20,
      switchThumb: 16,
      sliderTrack: 6,
      sliderThumb: 18,
      field: 320,
      popup: 300,
      dialog: 480,
      drawer: 380,
      tooltip: 240,
      card: 400
    }),
    Layer.succeed(Tokens.Radius, {
      check: 4,
      control: 7,
      avatarSquare: 6,
      container: 12,
      full: 9999
    }),
    Layer.succeed(Tokens.Stroke, {
      border: 1,
      focus: 2,
      focusOffset: 3
    }),
    Layer.succeed(Tokens.Text, {
      "1": "0.75rem",
      "2": "0.875rem",
      "3": "1.0625rem",
      "4": "1.25rem",
      "5": "1.5rem",
      "6": "2.1875rem",
      code: "0.8125rem"
    }),
    Layer.succeed(Tokens.Font, {
      body: ["Inter", "system-ui", "sans-serif"],
      mono: ["Berkeley Mono", "JetBrains Mono", "ui-monospace", "Menlo", "monospace"],
      display: ["Inter Display", "Inter", "system-ui", "sans-serif"]
    }),
    Layer.succeed(Tokens.Weight, {
      regular: 400,
      medium: 510,
      semibold: 590
    }),
    Layer.succeed(Tokens.Shadow, {
      overlay: "0 16px 40px -12px rgb(0 0 0 / 0.3)",
      control: "none"
    }),
    Layer.succeed(Tokens.Motion, {
      fast: "175 millis"
    })
  ),
  modes: {
    dark: Layer.mergeAll(
      Layer.succeed(Tokens.Gray, {
        1: "#08090a",
        2: "#17181a",
        3: "#212224",
        4: "#282a2d",
        5: "#2f3135",
        6: "#383a3f",
        7: "#45484e",
        8: "#5d6169",
        9: "#6a6f78",
        10: "#777c85",
        11: "#b0b4bc",
        12: "#edeef0"
      }),
      Layer.succeed(Tokens.Accent, {
        1: "#070811",
        2: "#121522",
        3: "#1e2244",
        4: "#262c5f",
        5: "#2f366f",
        6: "#39417e",
        7: "#444d91",
        8: "#515cac",
        9: "#5e6ad2",
        10: "#5661b1",
        11: "#a1b0ff",
        12: "#dae1fd",
        contrast: "#ffffff"
      }),
      Layer.succeed(Tokens.Danger, {
        1: "#191111",
        2: "#201314",
        3: "#3b1219",
        4: "#500f1c",
        5: "#611623",
        6: "#72232d",
        7: "#8c333a",
        8: "#b54548",
        9: "#e5484d",
        10: "#ec5d5e",
        11: "#ff9592",
        12: "#ffd1d9",
        contrast: "#ffffff"
      }),
      Layer.succeed(Tokens.Blue, {
        1: "#0d1520",
        2: "#111927",
        3: "#0d2847",
        4: "#003362",
        5: "#004074",
        6: "#104d87",
        7: "#205d9e",
        8: "#2870bd",
        9: "#0090ff",
        10: "#3b9eff",
        11: "#70b8ff",
        12: "#c2e6ff",
        contrast: "#ffffff"
      }),
      Layer.succeed(Tokens.Green, {
        1: "#0e1512",
        2: "#121b17",
        3: "#132d21",
        4: "#113b29",
        5: "#174933",
        6: "#20573e",
        7: "#28684a",
        8: "#2f7c57",
        9: "#30a46c",
        10: "#33b074",
        11: "#3dd68c",
        12: "#b1f1cb",
        contrast: "#ffffff"
      }),
      Layer.succeed(Tokens.Amber, {
        1: "#16120c",
        2: "#1d180f",
        3: "#302008",
        4: "#3f2700",
        5: "#4d3000",
        6: "#5c3d05",
        7: "#714f19",
        8: "#8f6424",
        9: "#ffc53d",
        10: "#ffd60a",
        11: "#ffca16",
        12: "#ffe7b3",
        contrast: "#21201c"
      }),
      Layer.succeed(Tokens.Rose, {
        1: "#191114",
        2: "#201318",
        3: "#381525",
        4: "#4d122f",
        5: "#5c1839",
        6: "#6d2545",
        7: "#873356",
        8: "#b0436e",
        9: "#e93d82",
        10: "#ee518a",
        11: "#ff92ad",
        12: "#fdd3e8",
        contrast: "#ffffff"
      })
    )
  }
})
