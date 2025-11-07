import { FieldGroup, ChoiceField } from "@hubspot/cms-components/fields";

export const styleFields = (
  <FieldGroup
    label="Styles"
    name="groupStyle"
    tab="STYLE"
  >
    <ChoiceField
      label="Alignment"
      name="alignment"
      display="select"
      choices={[
        ["center", "Center"],
        ["left", "Left"],
        ["right", "Right"],
      ]}
      default="center"
    />
  </FieldGroup>
);
