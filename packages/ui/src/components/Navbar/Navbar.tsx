import React, { useState } from "react";
import styles from "./Navbar.module.css";
import { useMessages } from "../../i18n";

export interface NavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Logo / nama produk di kiri */
  brand?: React.ReactNode;
  /** Tautan navigasi (gunakan <NavbarLink />) */
  children?: React.ReactNode;
  /** Area aksi di kanan (tombol, avatar) */
  actions?: React.ReactNode;
  /** Tempel di atas saat scroll */
  sticky?: boolean;
  /** Garis bawah */
  bordered?: boolean;
}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ brand, children, actions, sticky = false, bordered = true, className, ...props }, ref) => {
    const msg = useMessages();
    const [open, setOpen] = useState(false);
    return (
      <header
        ref={ref}
        className={[styles.navbar, sticky && styles.sticky, bordered && styles.bordered, className].filter(Boolean).join(" ")}
        {...props}
      >
        <div className={styles.bar}>
          {brand && <div className={styles.brand}>{brand}</div>}
          <nav aria-label={msg.mainNavigation} className={`${styles.nav} ${open ? styles.open : ""}`}>
            {children}
          </nav>
          {actions && <div className={styles.actions}>{actions}</div>}
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? msg.closeMenu : msg.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </header>
    );
  }
);
Navbar.displayName = "Navbar";

export interface NavbarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Tandai halaman aktif (aria-current="page") */
  active?: boolean;
}

export const NavbarLink = React.forwardRef<HTMLAnchorElement, NavbarLinkProps>(({ active = false, className, ...props }, ref) => (
  <a ref={ref} aria-current={active ? "page" : undefined} className={[styles.link, active && styles.active, className].filter(Boolean).join(" ")} {...props} />
));
NavbarLink.displayName = "NavbarLink";
