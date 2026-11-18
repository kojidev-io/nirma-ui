import React, { useState } from "react";
import styles from "./Avatar.module.css";
import { useMessages } from "../../i18n";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  /** Teks alternatif gambar */
  alt?: string;
  /** Nama pengguna; dipakai untuk membuat inisial saat gambar tidak ada */
  name?: string;
  fallback?: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "rounded" | "square";
  status?: "online" | "offline" | "busy" | "away";
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt = "Avatar",
      name,
      fallback,
      size = "md",
      shape = "circle",
      status,
      className,
      ...props
    },
    ref
  ) => {
    const msg = useMessages();
    const [hasError, setHasError] = useState(false);

    // Compute fallback initials if alt is given and no custom fallback
    const renderFallback = () => {
      if (fallback) return fallback;
      const source = name ?? alt;
      if (source) {
        const parts = source.trim().split(/\s+/);
        if (parts.length >= 2) {
          return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }
        return source.slice(0, 2).toUpperCase();
      }
      return "??";
    };

    const classNames = [
      styles.avatar,
      styles[size],
      styles[shape],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classNames} {...props}>
        {src && !hasError ? (
          <img
            src={src}
            alt={name ?? alt}
            className={styles.image}
            onError={() => setHasError(true)}
          />
        ) : (
          <span className={styles.fallbackText}>{renderFallback()}</span>
        )}

        {status && (
          <span
            className={[styles.statusBadge, styles[`status_${status}`]].join(" ")}
            aria-label={msg.statusLabel(status)}
          />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, max, size = "md", className, ...props }, ref) => {
    const childrenArray = React.Children.toArray(children);
    const visibleCount = max ? Math.min(childrenArray.length, max) : childrenArray.length;
    const remainingCount = max ? Math.max(0, childrenArray.length - max) : 0;
    const visibleChildren = childrenArray.slice(0, visibleCount);

    return (
      <div
        ref={ref}
        className={[styles.group, styles[`group_${size}`], className].filter(Boolean).join(" ")}
        {...props}
      >
        {visibleChildren.map((child, idx) => {
          if (React.isValidElement<AvatarProps>(child)) {
            return React.cloneElement(child, {
              key: idx,
              size: child.props.size || size,
              className: [child.props.className, styles.groupItem].filter(Boolean).join(" "),
            });
          }
          return child;
        })}
        {remainingCount > 0 && (
          <div
            className={[styles.avatar, styles[size], styles.circle, styles.overflowBadge]
              .filter(Boolean)
              .join(" ")}
          >
            <span className={styles.fallbackText}>+{remainingCount}</span>
          </div>
        )}
      </div>
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";
