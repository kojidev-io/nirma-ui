import type { TFunction } from "./index";

/** Teks demo yang layak diterjemahkan: bukan identifier / nilai prop (mis. "primary", "md"). */
const looksLikeText = (s: string) => /\s/.test(s) || /^[A-Z]/.test(s) || /[^\x00-\x7f]/.test(s);

/**
 * Menerjemahkan teks demo di dalam contoh kode (string "...", teks JSX, dan komentar)
 * memakai kamus yang sama dengan UI. Teks yang tidak ada di kamus dibiarkan apa adanya.
 */
export function translateCode(code: string, t: TFunction): string {
  const tr = (s: string, requireText = true) => {
    if (!s.trim() || (requireText && !looksLikeText(s))) return s;
    const lead = /^\s*/.exec(s)![0];
    const trail = /\s*$/.exec(s)![0];
    const core = s.trim();
    const out = t(core);
    return out === core ? s : lead + out + trail;
  };

  return (
    code
      // atribut teks (label="atau"): boleh satu kata huruf kecil
      .replace(/\b(label|title|placeholder|description|helperText|error|alt|legend)="([^"\n]*)"/g, (m, attr: string, inner: string) => {
        const out = tr(inner, false);
        return out === inner ? m : `${attr}="${out.replace(/"/g, '\\"')}"`;
      })
      // "string" pada atribut / objek (escape " di hasil terjemahan)
      .replace(/"((?:[^"\\\n]|\\.)*)"/g, (m, inner: string) => {
        const out = tr(inner);
        return out === inner ? m : `"${out.replace(/(?<!\\)"/g, '\\"')}"`;
      })
      // teks JSX satu baris: <Tag>teks</Tag>
      .replace(/>([^<>{}\n]+)</g, (m, inner: string) => {
        const out = tr(inner, false);
        return out === inner ? m : `>${out}<`;
      })
      // baris yang hanya berisi teks JSX (multi-baris) dan komentar shell "# ..."
      .replace(/^(\s*)(# )?([^<>{}=;"'\n]+?)(\s*)$/gm, (m, indent: string, hash: string | undefined, inner: string, trail: string) => {
        const out = tr(inner, false);
        return out === inner ? m : `${indent}${hash ?? ""}${out}${trail}`;
      })
      // komentar // ... dan {/* ... */}
      .replace(/(\/\/ ?)([^\n]+)/g, (m, mark: string, inner: string) => {
        const out = tr(inner, false);
        return out === inner ? m : mark + out;
      })
      .replace(/(\{\/\* ?)([^*\n]+?)( ?\*\/\})/g, (m, a: string, inner: string, b: string) => {
        const out = tr(inner, false);
        return out === inner ? m : a + out + b;
      })
  );
}
