import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert } from "../components/Alert";
import { Calendar } from "../components/Calendar";
import { I18nProvider, LOCALES, MESSAGES } from "./index";

describe("i18n", () => {
  it("default bahasa Indonesia tanpa provider", () => {
    render(<Alert onClose={() => {}}>x</Alert>);
    expect(screen.getByRole("button", { name: "Tutup" })).toBeInTheDocument();
  });

  it.each([
    ["en", "Close"],
    ["ja", "閉じる"],
  ] as const)("provider %s mengganti label bawaan", (locale, label) => {
    render(
      <I18nProvider locale={locale}>
        <Alert onClose={() => {}}>x</Alert>
      </I18nProvider>,
    );
    expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
  });

  it("header kalender mengikuti bahasa", () => {
    render(
      <I18nProvider locale="ja">
        <Calendar value="2025-03-05" />
      </I18nProvider>,
    );
    expect(screen.getByText("2025年3月")).toBeInTheDocument();
  });

  it("messages bisa dioverride sebagian", () => {
    render(
      <I18nProvider locale="en" messages={{ close: "Dismiss" }}>
        <Alert onClose={() => {}}>x</Alert>
      </I18nProvider>,
    );
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeInTheDocument();
  });

  it("semua locale punya kunci yang sama", () => {
    const keys = Object.keys(MESSAGES.id).sort();
    for (const l of LOCALES) expect(Object.keys(MESSAGES[l]).sort()).toEqual(keys);
  });
});
