import React from 'react';
import { ModuleMeta } from '../../types/modules.js';
import { RichText } from '@hubspot/cms-components';
import { createComponent } from '../../utils/create-component.js';
import cx, { staticWithModule } from '../../utils/classnames.js';
import { getLinkFieldHref, getLinkFieldRel, getLinkFieldTarget } from '../../utils/content-fields.js';
import styles from './styles.module.css';
import { Button } from '../../ButtonComponent/index.js';
import HeadingComponent from '../../HeadingComponent/index.js';
import buttonIconSvg from '../Button/assets/button.svg';

const swm = staticWithModule(styles);

const Banner = createComponent('section');
const BannerInner = createComponent('div');
const Actions = createComponent('div');

type BackgroundImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy' | 'disabled';
};

type ButtonContentLink = any;

type Props = {
  groupContent: {
    headingAndTextHeadingLevel?: string;
    headingAndTextHeading?: string;
    richTextContentHTML?: string;
  };
  groupButton?: {
    showButton?: boolean;
    buttonContentText?: string;
    buttonContentLink?: ButtonContentLink;
    buttonContentShowIcon?: boolean;
    buttonContentIconPosition?: 'left' | 'right';
  };
  groupBackground?: {
    backgroundType?: 'color' | 'image';
    backgroundColor?: { color?: string };
    backgroundImage?: BackgroundImage;
  };
};

export const Component: React.FC<Props> = (props) => {
  const { groupContent = {}, groupButton = {}, groupBackground = {} } = props;

  const { headingAndTextHeadingLevel = 'h2', headingAndTextHeading, richTextContentHTML } = groupContent;

  const {
    showButton = false,
    buttonContentText = '',
    buttonContentLink = {},
    buttonContentShowIcon = false,
    buttonContentIconPosition = 'right',
  } = groupButton;

  const { backgroundType = 'color', backgroundColor, backgroundImage } = groupBackground;

  const inlineStyle: React.CSSProperties = {};
  if (backgroundType === 'color' && backgroundColor?.color) {
    inlineStyle.backgroundColor = backgroundColor.color;
  } else if (backgroundType === 'image' && backgroundImage?.src) {
    inlineStyle.backgroundImage = `url(${backgroundImage.src})`;
    inlineStyle.backgroundSize = 'cover';
    inlineStyle.backgroundPosition = 'center';
  }

  return (
    <Banner className={cx(swm('hs-elevate-callout-banner'), styles['hs-elevate-callout-banner'])} style={inlineStyle}>
      <BannerInner className={swm('hs-elevate-callout-banner__inner')}>
        {headingAndTextHeading && (
          <HeadingComponent
            headingLevel={headingAndTextHeadingLevel as any}
            heading={headingAndTextHeading}
            headingStyleVariant={'h2' as any}
            additionalClassArray={['hs-elevate-callout-banner__title']}
          />
        )}
        {richTextContentHTML && (
          <RichText fieldPath="groupContent.richTextContentHTML" className={swm('hs-elevate-callout-banner__description')} />
        )}
        {showButton && (
          <Actions className={swm('hs-elevate-callout-banner__actions')}>
            <Button
              href={getLinkFieldHref(buttonContentLink)}
              rel={getLinkFieldRel(buttonContentLink)}
              target={getLinkFieldTarget(buttonContentLink)}
              showIcon={buttonContentShowIcon}
              iconFieldPath="groupButton.buttonContentIcon"
              iconPosition={buttonContentIconPosition}
              buttonStyle="primary"
              buttonSize="medium"
              additionalClassArray={['hs-elevate-callout-banner__button']}
            >
              {buttonContentText}
            </Button>
          </Actions>
        )}
      </BannerInner>
    </Banner>
  );
};

export { fields } from './fields.js';

export const meta: ModuleMeta = {
  label: 'Callout Banner',
  content_types: ['SITE_PAGE', 'LANDING_PAGE', 'BLOG_LISTING', 'BLOG_POST'],
  categories: ['design', 'body_content'],
  icon: buttonIconSvg,
};

export const defaultModuleConfig = {
  moduleName: 'elevate/components/modules/callout_banner',
  version: 0,
  themeModule: true,
};


