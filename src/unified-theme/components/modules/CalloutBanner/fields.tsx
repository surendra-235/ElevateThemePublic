import {
  ModuleFields,
  FieldGroup,
  ChoiceField,
  ColorField,
  ImageField,
  BooleanField,
  AdvancedVisibility,
} from '@hubspot/cms-components/fields';
import { HeadingAndText, ButtonContent, RichTextContent } from '../../fieldLibrary/index.js';

const buttonFieldVisibility: AdvancedVisibility = {
  boolean_operator: 'OR',
  criteria: [
    {
      controlling_field_path: 'groupButton.showButton',
      controlling_value_regex: 'true',
      operator: 'EQUAL',
    },
  ],
};

export const fields = (
  <ModuleFields>
    <FieldGroup label="Background" name="groupBackground" display="inline">
      <ChoiceField
        label="Background type"
        name="backgroundType"
        choices={[
          ['color', 'Color'],
          ['image', 'Image'],
        ]}
        default="color"
        display="radio"
      />
      <ColorField
        label="Background color"
        name="backgroundColor"
        visibility={{
          controlling_field: 'groupBackground.backgroundType',
          controlling_value_regex: 'color',
          operator: 'EQUAL',
        }}
        default={{ color: '#F5F7FA' }}
      />
      <ImageField
        label="Background image"
        name="backgroundImage"
        visibility={{
          controlling_field: 'groupBackground.backgroundType',
          controlling_value_regex: 'image',
          operator: 'EQUAL',
        }}
        resizable={false}
        responsive={false}
        showLoading={true}
        default={{
          src: '',
          alt: '',
          loading: 'lazy',
        }}
      />
    </FieldGroup>

    <FieldGroup label="Content" name="groupContent" display="inline">
      <HeadingAndText headingTextLabel="Title" headingLevelDefault="h2" textDefault="Your callout title" />
      <RichTextContent
        label="Description"
        featureSet="text"
        richTextDefault="<p>Add a concise, compelling description here.</p>"
      />
    </FieldGroup>

    <FieldGroup label="Button" name="groupButton" display="inline">
      <BooleanField label="Show button" name="showButton" display="toggle" default={true} />
      <ButtonContent
        textDefault="Learn more"
        linkDefault={{
          open_in_new_tab: true,
        }}
        textVisibility={buttonFieldVisibility}
        linkVisibility={buttonFieldVisibility}
      />
    </FieldGroup>
  </ModuleFields>
);
