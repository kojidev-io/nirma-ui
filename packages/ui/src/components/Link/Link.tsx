import React from "react";
import styles from "./Link.module.css";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Gaya garis bawah */
  underline?: "always" | "hover" | "none";
  /** Warna tautan */
  variant?: "primary" | "muted";
  /** Tandai tautan eksternal: buka di tab baru dan tampilkan ikon panah */
  external?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ underline = "hover", variant = "primary", external = false, children, className, ...props }, ref) => (
    <a
      ref={ref}
      className={[styles.link, styles[variant], styles[`u-${underline}`], className].filter(Boolean).join(" ")}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && (
        <svg className={styles.icon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      )}
    </a>
  )
);
Link.displayName = "Link";
