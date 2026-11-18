import React from "react";
import styles from "./Stepper.module.css";
import { useMessages } from "../../i18n";

export interface StepperStep {
  /** Judul langkah */
  title: React.ReactNode;
  /** Keterangan singkat di bawah judul */
  description?: React.ReactNode;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
  /** Daftar langkah */
  steps: StepperStep[];
  /** Indeks langkah aktif, mulai dari 0. Langkah sebelumnya dianggap selesai */
  currentStep: number;
  /** Arah susunan langkah */
  orientation?: "horizontal" | "vertical";
  /** Jika diisi, langkah yang sudah selesai bisa diklik untuk kembali */
  onStepClick?: (index: number) => void;
}

export const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  ({ steps, currentStep, orientation = "horizontal", onStepClick, className, ...props }, ref) => {
    const msg = useMessages();
    return (
    <ol
      ref={ref}
      aria-label={msg.steps}
      className={[styles.root, styles[orientation], className].filter(Boolean).join(" ")}
      {...props}
    >
      {steps.map((step, i) => {
        const status = i < currentStep ? "complete" : i === currentStep ? "current" : "upcoming";
        const clickable = Boolean(onStepClick) && status === "complete";
        const marker = (
          <span className={`${styles.marker} ${styles[status]}`} aria-hidden="true">
            {status === "complete" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              i + 1
            )}
          </span>
        );
        const text = (
          <span className={styles.text}>
            <span className={styles.title}>{step.title}</span>
            {step.description && <span className={styles.description}>{step.description}</span>}
          </span>
        );
        return (
          <li key={i} className={`${styles.step} ${styles[status]}`} aria-current={status === "current" ? "step" : undefined}>
            {clickable ? (
              <button type="button" className={styles.content} onClick={() => onStepClick?.(i)}>
                {marker}
                {text}
              </button>
            ) : (
              <span className={styles.content}>
                {marker}
                {text}
              </span>
            )}
            {i < steps.length - 1 && <span className={`${styles.connector} ${i < currentStep ? styles.connectorDone : ""}`} aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
  }
);

Stepper.displayName = "Stepper";
