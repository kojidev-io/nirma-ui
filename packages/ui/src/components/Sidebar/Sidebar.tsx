import React, { createContext, useContext } from "react";
import styles from "./Sidebar.module.css";
import { useMessages } from "../../i18n";

const Ctx = createContext({ collapsed: false });

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Mode ringkas: hanya ikon */
  collapsed?: boolean;
  /** Bagian atas (logo / nama workspace) */
  header?: React.ReactNode;
  /** Bagian bawah (profil, pengaturan) */
  footer?: React.ReactNode;
  /** Lebar saat terbuka (px) */
  width?: number;
}

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ collapsed = false, header, footer, width = 248, className, style, children, ...props }, ref) => {
    const msg = useMessages();
    return (
    <Ctx.Provider value={{ collapsed }}>
      <aside
        ref={ref}
        className={[styles.sidebar, collapsed && styles.collapsed, className].filter(Boolean).join(" ")}
        style={{ width: collapsed ? 60 : width, ...style }}
        {...props}
      >
        {header && <div className={styles.header}>{header}</div>}
        <nav aria-label={msg.sidebar} className={styles.nav}>{children}</nav>
        {footer && <div className={styles.footer}>{footer}</div>}
      </aside>
    </Ctx.Provider>
  );
  }
);
Sidebar.displayName = "Sidebar";

export interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export const SidebarSection = ({ title, className, children, ...props }: SidebarSectionProps) => {
  const { collapsed } = useContext(Ctx);
  return (
    <div className={[styles.section, className].filter(Boolean).join(" ")} {...props}>
      {title && !collapsed && <div className={styles.title}>{title}</div>}
      {title && collapsed && <div className={styles.rule} aria-hidden="true" />}
      {children}
    </div>
  );
};
SidebarSection.displayName = "SidebarSection";

export interface SidebarItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: React.ReactNode;
  /** Penanda di kanan, mis. jumlah notifikasi */
  badge?: React.ReactNode;
  active?: boolean;
}

export const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ icon, badge, active = false, className, children, title, ...props }, ref) => {
    const { collapsed } = useContext(Ctx);
    const text = typeof children === "string" ? children : undefined;
    return (
      <a
        ref={ref}
        aria-current={active ? "page" : undefined}
        title={collapsed ? title ?? text : title}
        aria-label={collapsed ? props["aria-label"] ?? text : props["aria-label"]}
        className={[styles.item, active && styles.active, className].filter(Boolean).join(" ")}
        {...props}
      >
        {icon && <span className={styles.icon}>{icon}</span>}
        {!collapsed && <span className={styles.label}>{children}</span>}
        {!collapsed && badge && <span className={styles.badge}>{badge}</span>}
      </a>
    );
  }
);
SidebarItem.displayName = "SidebarItem";
