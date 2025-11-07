import {
  ModuleFields,
  NumberField,
  ColorField,
  ChoiceField,
  BooleanField,
} from "@hubspot/cms-components/fields";

export const fields = (
  <ModuleFields>
    <NumberField
      name="thickness"
      label="Thickness (px)"
      default={2}
      min={1}
      max={20}
      display="slider"
    />
    <ColorField
      name="color"
      label="Color"
      default={{ color: "#e1e1e1" }}
    />
    <ChoiceField
      name="style"
      label="Line style"
      display="select"
      choices={[
        ["solid", "Solid"],
        ["dashed", "Dashed"],
        ["dotted", "Dotted"],
      ]}
      default="solid"
    />
    <NumberField
      name="marginTop"
      label="Top margin (px)"
      default={24}
      min={0}
      max={160}
      display="slider"
    />
    <NumberField
      name="marginBottom"
      label="Bottom margin (px)"
      default={24}
      min={0}
      max={160}
      display="slider"
    />
    <BooleanField
      name="showOnMobile"
      label="Show on mobile"
      display="toggle"
      default={true}
    />
  </ModuleFields>
);
