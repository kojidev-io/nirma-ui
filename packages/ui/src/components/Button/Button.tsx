import React from "react";
import styles from "./Button.module.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Gaya varian tombol */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  /** Ukuran tombol */
  size?: "sm" | "md" | "lg";
  /** Tampilkan loading spinner */
  isLoading?: boolean;
  /** Elemen icon sebelum teks */
  leftIcon?: React.ReactNode;
  /** Elemen icon setelah teks */
  rightIcon?: React.ReactNode;
  /** Lebarkan tombol memenuhi container */
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const classNames = [
      styles.button,
      styles[variant],
      styles[size],
      fullWidth && styles.fullWidth,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || isLoading}
        aria-disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <span className={styles.spinner} aria-hidden="true" />}
        {!isLoading && leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
