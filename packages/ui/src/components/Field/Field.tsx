import React, { useId } from "react";
import styles from "./Field.module.css";

/** Props yang diberikan `Field` ke kontrol di dalamnya agar label, deskripsi, dan error terhubung. */
export interface FieldControlAttributes {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  "aria-required"?: boolean;
}

export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Label teks di atas kontrol */
  label?: React.ReactNode;
  /** Teks bantuan; disembunyikan saat `error` terisi */
  description?: React.ReactNode;
  /** Pesan error validasi; menandai kontrol `aria-invalid` */
  error?: React.ReactNode;
  /** Tandai wajib diisi (tanda bintang pada label dan `aria-required`) */
  required?: boolean;
  /** ID kontrol; dibuat otomatis jika kosong */
  htmlFor?: string;
  /** Susunan label dan kontrol */
  orientation?: "vertical" | "horizontal";
  /** Satu kontrol (elemen) yang otomatis menerima id/aria, atau fungsi yang menerima props tersebut */
  children: React.ReactElement | ((control: FieldControlAttributes) => React.ReactNode);
}

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ label, description, error, required, htmlFor, orientation = "vertical", children, className, ...props }, ref) => {
    const autoId = useId();
    const controlId = htmlFor ?? `${autoId}-control`;
    const descId = `${autoId}-desc`;
    const errorId = `${autoId}-error`;
    const describedBy = error ? errorId : description ? descId : undefined;

    const control: FieldControlAttributes = {
      id: controlId,
      "aria-describedby": describedBy,
      "aria-invalid": error ? true : undefined,
      "aria-required": required || undefined,
    };

    const rendered =
      typeof children === "function"
        ? children(control)
        : React.isValidElement<Record<string, unknown>>(children)
          ? React.cloneElement(children, {
              id: (children.props.id as string | undefined) ?? control.id,
              "aria-describedby": [children.props["aria-describedby"] as string | undefined, control["aria-describedby"]].filter(Boolean).join(" ") || undefined,
              "aria-invalid": control["aria-invalid"],
              "aria-required": control["aria-required"],
            })
          : children;

    return (
      <div ref={ref} className={[styles.field, orientation === "horizontal" && styles.horizontal, className].filter(Boolean).join(" ")} {...props}>
        {(label || (description && orientation === "horizontal")) && (
          <div className={styles.head}>
            {label && (
              <label htmlFor={typeof children === "function" ? controlId : ((children.props as { id?: string }).id ?? controlId)} className={styles.label}>
                {label}
                {required && <span className={styles.required} aria-hidden="true">*</span>}
              </label>
            )}
            {orientation === "horizontal" && description && !error && (
              <p id={descId} className={styles.description}>
                {description}
              </p>
            )}
          </div>
        )}
        <div className={styles.control}>
          {rendered}
          {error ? (
            <span id={errorId} className={styles.error} role="alert">
              {error}
            </span>
          ) : description && orientation === "vertical" ? (
            <p id={descId} className={styles.description}>
              {description}
            </p>
          ) : null}
        </div>
      </div>
    );
  }
);

Field.displayName = "Field";

export interface FieldsetProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "children"> {
  /** Judul grup (elemen <legend>) */
  legend: React.ReactNode;
  /** Teks bantuan di bawah judul grup */
  description?: React.ReactNode;
  /** Pesan error untuk seluruh grup */
  error?: React.ReactNode;
  /** Tampilkan bingkai di sekeliling grup */
  bordered?: boolean;
  /** Field di dalam grup */
  children?: React.ReactNode;
}

export const Fieldset = React.forwardRef<HTMLFieldSetElement, FieldsetProps>(
  ({ legend, description, error, bordered = false, children, className, ...props }, ref) => {
    const autoId = useId();
    const describedBy = [description ? `${autoId}-desc` : null, error ? `${autoId}-error` : null].filter(Boolean).join(" ") || undefined;
    return (
      <fieldset
        ref={ref}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={[styles.fieldset, bordered && styles.bordered, className].filter(Boolean).join(" ")}
        {...props}
      >
        <legend className={styles.legend}>{legend}</legend>
        {description && (
          <p id={`${autoId}-desc`} className={styles.description}>
            {description}
          </p>
        )}
        <div className={styles.fieldsetBody}>{children}</div>
        {error && (
          <span id={`${autoId}-error`} className={styles.error} role="alert">
            {error}
          </span>
        )}
      </fieldset>
    );
  }
);

Fieldset.displayName = "Fieldset";
