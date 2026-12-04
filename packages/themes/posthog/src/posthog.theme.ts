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

export const posthog = Theme.make(Tokens, {
  name: "posthog",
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
      1: "#eeefe9",
      2: "#e6e6e4",
      3: "#dbdcda",
      4: "#d2d3d0",
      5: "#cacac7",
      6: "#c1c2be",
      7: "#b5b6b1",
      8: "#a2a29c",
      9: "#74756d",
      10: "#696a63",
      11: "#4d4e48",
      12: "#20201b"
    }),
    Layer.succeed(Tokens.Accent, {
      1: "#ecebe9",
      2: "#f3e5d3",
      3: "#ffd9a4",
      4: "#ffca76",
      5: "#ffbb42",
      6: "#f8b043",
      7: "#e49e2f",
      8: "#d28400",
      9: "#f7a501",
      10: "#eb9500",
      11: "#895300",
      12: "#4d3615",
      contrast: "#2d1e0a"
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
      control: 6,
      avatarSquare: 4,
      container: 8,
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
      body: ["IBM Plex Sans", "system-ui", "sans-serif"],
      mono: ["IBM Plex Mono", "ui-monospace", "Menlo", "monospace"],
      display: ["IBM Plex Sans", "system-ui", "sans-serif"]
    }),
    Layer.succeed(Tokens.Weight, {
      regular: 400,
      medium: 500,
      semibold: 700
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
        1: "#1d1f27",
        2: "#262724",
        3: "#2f2f2e",
        4: "#35362c",
        5: "#3b3c37",
        6: "#43443a",
        7: "#505147",
        8: "#66675c",
        9: "#737469",
        10: "#7f8078",
        11: "#b6b7ab",
        12: "#eef0e2"
      }),
      Layer.succeed(Tokens.Accent, {
        1: "#231f1a",
        2: "#29231b",
        3: "#3a2b16",
        4: "#4b3003",
        5: "#573804",
        6: "#644416",
        7: "#775523",
        8: "#95692a",
        9: "#f7a501",
        10: "#eb9a00",
        11: "#ffb74b",
        12: "#fee3c1",
        contrast: "#2d1e0a"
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
