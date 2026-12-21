import type { ButtonHTMLAttributes } from "react";
import styles from "./CheckoutPanel.module.css";

/** A local copy of the design system's Button. */
export function AppButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={styles.link} {...props} />;
}
