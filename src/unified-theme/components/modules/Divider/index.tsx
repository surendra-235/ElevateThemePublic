import React from "react";
import styles from "./divider.module.css";


export const Component: React.FC<any> = (props) => {
  const { thickness, color, style, marginTop, marginBottom, showOnMobile } = props;

  const colorValue = typeof color === "string" ? color : color?.color;

  const dividerStyle = {
    "--divider-thickness": `${thickness}px`,
    "--divider-style": style,
    "--divider-color": colorValue,
    "--divider-margin-top": `${marginTop}px`,
    "--divider-margin-bottom": `${marginBottom}px`,
  } as React.CSSProperties;

  return (
    <hr
      className={`${styles.divider} ${
        !showOnMobile ? styles.hideMobile : ""
      }`}
      style={dividerStyle}
    />
  );
};

export { fields } from './fields.js';

export const meta = {
  label: "Divider",
  content_types: ["SITE_PAGE", "LANDING_PAGE"],
  categories: ["design", "body_content"],
};

export const defaultModuleConfig = {
  moduleName: "elevate/components/modules/divider",
  version: 0,
  themeModule: true,
};
