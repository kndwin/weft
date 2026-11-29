import * as Manifest from "@weft/design-system/Manifest"
import { CalendarWebRecipe } from "../../feature/date/calendar.component.recipe.web.ts"
import { DateFieldWebRecipe } from "../../feature/date/date-field.component.recipe.web.ts"
import { ComboboxWebRecipe } from "../../feature/combobox/combobox.component.recipe.web.ts"
import { ContextMenuWebRecipe } from "../../feature/menu/context-menu.component.recipe.web.ts"
import { MenubarWebRecipe } from "../../feature/menu/menubar.component.recipe.web.ts"
import { FileDropWebRecipe } from "../../feature/file-drop/file-drop.component.recipe.web.ts"
import { SortableListWebRecipe } from "../../feature/sortable-list/sortable-list.component.recipe.web.ts"
import { VirtualListWebRecipe } from "../../feature/virtual-list/virtual-list.component.recipe.web.ts"
import { ProgressWebRecipe } from "../../feature/progress/progress.component.recipe.web.ts"
import { CheckboxGroupWebRecipe } from "../../feature/checkbox/checkbox-group.component.recipe.web.ts"
import { ToggleGroupWebRecipe } from "../../feature/toggle/toggle-group.component.recipe.web.ts"
import { FieldsetWebRecipe } from "../../feature/fieldset/fieldset.component.recipe.web.ts"
import { FormBaseRecipe } from "../../feature/form/form.component.recipe.ts"
import { NumberFieldWebRecipe } from "../../feature/number-field/number-field.component.recipe.web.ts"
import { OtpFieldWebRecipe } from "../../feature/otp-field/otp-field.component.recipe.web.ts"
import { PreviewCardWebRecipe } from "../../feature/preview-card/preview-card.component.recipe.web.ts"
import { TabsWebRecipe } from "../../feature/tabs/tabs.component.recipe.web.ts"
import { AccordionWebRecipe } from "../../feature/accordion/accordion.component.recipe.web.ts"
import { CollapsibleWebRecipe } from "../../feature/collapsible/collapsible.component.recipe.web.ts"
import { SeparatorBaseRecipe } from "../../feature/separator/separator.component.recipe.ts"
import { ScrollAreaWebRecipe } from "../../feature/scroll-area/scroll-area.component.recipe.web.ts"
import { ToolbarWebRecipe } from "../../feature/toolbar/toolbar.component.recipe.web.ts"
import { NavigationMenuWebRecipe } from "../../feature/navigation-menu/navigation-menu.component.recipe.web.ts"
import { DialogWebRecipe } from "../../feature/dialog/dialog.component.recipe.web.ts"
import { DrawerWebRecipe } from "../../feature/drawer/drawer.component.recipe.web.ts"
import { PopoverWebRecipe } from "../../feature/popover/popover.component.recipe.web.ts"
import { TooltipWebRecipe } from "../../feature/tooltip/tooltip.component.recipe.web.ts"
import { MenuWebRecipe } from "../../feature/menu/menu.component.recipe.web.ts"
import { ToastWebRecipe } from "../../feature/toast/toast.component.recipe.web.ts"
import { CheckboxWebRecipe } from "../../feature/checkbox/checkbox.component.recipe.web.ts"
import { FieldBaseRecipe } from "../../feature/field/field.component.recipe.ts"
import { InputWebRecipe } from "../../feature/field/input.component.recipe.web.ts"
import { RadioGroupWebRecipe } from "../../feature/radio-group/radio-group.component.recipe.web.ts"
import { SelectWebRecipe } from "../../feature/select/select.component.recipe.web.ts"
import { SliderWebRecipe } from "../../feature/slider/slider.component.recipe.web.ts"
import { SwitchWebRecipe } from "../../feature/switch/switch.component.recipe.web.ts"
import { ToggleWebRecipe } from "../../feature/toggle/toggle.component.recipe.web.ts"
import { AvatarWebRecipe } from "../../feature/avatar/avatar.component.recipe.web.ts"
import { ButtonWebRecipe } from "../button/button.component.recipe.web.ts"
import { DeviceFrameWebRecipe } from "../../feature/device-frame/device-frame.component.recipe.web.ts"
import { StepDiagramWebRecipe } from "../../feature/step-diagram/step-diagram.component.recipe.web.ts"
import { CodeBlockWebRecipe } from "../../feature/code-block/code-block.component.recipe.web.ts"
import { Tokens } from "../token/contract.token.ts"
import { CenterWebRecipe } from "../../feature/layout/center.component.recipe.web.ts"
import { GridSpanWebRecipe, GridWebRecipe } from "../../feature/layout/grid.component.recipe.web.ts"
import {
  LayoutContentWebRecipe,
  LayoutFooterWebRecipe,
  LayoutHeaderWebRecipe,
  LayoutPanelWebRecipe,
  LayoutWebRecipe
} from "../../feature/layout/layout.component.recipe.web.ts"
import { SectionWebRecipe } from "../../feature/layout/section.component.recipe.web.ts"
import { StackItemBaseRecipe, StackBaseRecipe } from "../../feature/layout/stack.component.recipe.ts"
import { SwatchWebRecipe } from "../../feature/swatch/swatch.component.recipe.web.ts"
import { TextBaseRecipe } from "../../feature/text/text.component.recipe.ts"

export const manifest = Manifest.make({
  tokens: Tokens,
  recipes: [
    ButtonWebRecipe,
    AvatarWebRecipe,
    CodeBlockWebRecipe,
    StepDiagramWebRecipe,
    DeviceFrameWebRecipe,
    InputWebRecipe,
    FieldBaseRecipe,
    CheckboxWebRecipe,
    SwitchWebRecipe,
    RadioGroupWebRecipe,
    SelectWebRecipe,
    SliderWebRecipe,
    ToggleWebRecipe,
    DialogWebRecipe,
    DrawerWebRecipe,
    PopoverWebRecipe,
    TooltipWebRecipe,
    MenuWebRecipe,
    ToastWebRecipe,
    TabsWebRecipe,
    AccordionWebRecipe,
    CollapsibleWebRecipe,
    SeparatorBaseRecipe,
    ScrollAreaWebRecipe,
    ToolbarWebRecipe,
    NavigationMenuWebRecipe,
    StackBaseRecipe,
    StackItemBaseRecipe,
    GridWebRecipe,
    GridSpanWebRecipe,
    CenterWebRecipe,
    SectionWebRecipe,
    LayoutWebRecipe,
    LayoutHeaderWebRecipe,
    LayoutPanelWebRecipe,
    LayoutContentWebRecipe,
    LayoutFooterWebRecipe,
    TextBaseRecipe,
    SwatchWebRecipe,
    ProgressWebRecipe,
    CheckboxGroupWebRecipe,
    ToggleGroupWebRecipe,
    FieldsetWebRecipe,
    FormBaseRecipe,
    NumberFieldWebRecipe,
    OtpFieldWebRecipe,
    PreviewCardWebRecipe,
    CalendarWebRecipe,
    DateFieldWebRecipe,
    ComboboxWebRecipe,
    ContextMenuWebRecipe,
    MenubarWebRecipe,
    FileDropWebRecipe,
    SortableListWebRecipe,
    VirtualListWebRecipe
  ]
})
