import React from "react";
import styles from "./ChatBubble.module.css";

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  placement?: "start" | "end";
}

export const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  ({ children, placement = "start", className, ...props }, ref) => {
    const classNames = [
      styles.chat,
      styles[placement],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classNames} {...props}>
        {children}
      </div>
    );
  }
);
ChatBubble.displayName = "ChatBubble";

export interface ChatBubbleHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export const ChatBubbleHeader = React.forwardRef<HTMLDivElement, ChatBubbleHeaderProps>(
  ({ children, className, ...props }, ref) => (
    <div ref={ref} className={[styles.header, className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  )
);
ChatBubbleHeader.displayName = "ChatBubbleHeader";

export interface ChatBubbleMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "primary" | "secondary" | "muted";
}
export const ChatBubbleMessage = React.forwardRef<HTMLDivElement, ChatBubbleMessageProps>(
  ({ children, variant = "default", className, ...props }, ref) => (
    <div
      ref={ref}
      className={[styles.message, styles[variant], className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  )
);
ChatBubbleMessage.displayName = "ChatBubbleMessage";

export interface ChatBubbleFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export const ChatBubbleFooter = React.forwardRef<HTMLDivElement, ChatBubbleFooterProps>(
  ({ children, className, ...props }, ref) => (
    <div ref={ref} className={[styles.footer, className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  )
);
ChatBubbleFooter.displayName = "ChatBubbleFooter";
