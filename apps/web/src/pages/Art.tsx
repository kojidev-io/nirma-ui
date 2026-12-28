import type React from "react";

/** Ilustrasi abstrak milik sistem ini; warnanya dari token sehingga ikut tema. */

const c = (n: number) => `var(--chart-${n})`;
const LINE = "var(--border-strong)";
const INK = "var(--text-secondary)";
const BG = "var(--bg-surface)";

export function HeroArt({ kind }: { kind: "foundations" | "components" | "brand" | "patterns" }) {
  return (
    <svg viewBox="0 0 320 240" width="320" height="240" aria-hidden="true" fill="none">
      {kind === "foundations" && (
        <>
          <circle cx="90" cy="92" r="62" fill={c(3)} />
          <rect x="148" y="24" width="112" height="112" rx="24" fill={c(4)} />
          <path d="M178 226 L236 128 L294 226 Z" fill={c(2)} />
          <rect x="62" y="142" width="96" height="80" rx="8" fill={BG} stroke={INK} strokeWidth="3" />
          <path d="M110 142v80M62 182h48" stroke={INK} strokeWidth="3" />
          <text x="204" y="98" textAnchor="middle" fontSize="48" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">Aa</text>
          <path d="M62 112c22 0 22-40 56-40" stroke="#0b0d12" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {kind === "components" && (
        <>
          <rect x="176" y="14" width="128" height="68" rx="14" fill={c(1)} />
          <rect x="56" y="44" width="100" height="34" rx="6" fill={c(4)} />
          <path d="M128 56l8 9 8-9" stroke="#fff" strokeWidth="3" />
          <rect x="58" y="102" width="70" height="96" rx="6" fill={c(2)} />
          <path d="M72 124h42M72 148h42M72 172h42" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <rect x="148" y="102" width="66" height="34" rx="17" stroke={INK} strokeWidth="4" />
          <circle cx="197" cy="119" r="9" fill={INK} />
          <rect x="140" y="160" width="166" height="62" rx="12" fill={c(3)} opacity="0.35" />
          <rect x="178" y="180" width="128" height="20" rx="10" fill={c(3)} />
          <path d="M22 80c28-6 20-44 0-28s-6 70 14 82M24 134l14 6-2-16" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {kind === "brand" && (
        <>
          <circle cx="220" cy="84" r="72" fill={c(8)} opacity="0.85" />
          <image href="/favicon.svg" x="58" y="62" width="128" height="128" />
          <rect x="200" y="168" width="44" height="44" rx="10" fill={c(3)} />
          <rect x="252" y="168" width="44" height="44" rx="10" fill={c(2)} />
        </>
      )}
      {kind === "patterns" && (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={50 + i * 34} y={28 + i * 44} width="190" height="104" rx="12" fill={BG} stroke={c(i + 1)} strokeWidth="4" />
          ))}
          <path d="M136 148h112M136 170h80" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
          <rect x="196" y="188" width="54" height="18" rx="4" fill={c(3)} />
        </>
      )}
    </svg>
  );
}

const AC = "var(--ui-primary)";
const SOFT = "var(--ui-primary-subtle)";
const MUTE = "var(--bg-subtle)";
const RED = "var(--ui-danger)";

const bar = (x: number, y: number, w: number, fill = LINE, h = 8) => <rect key={`b${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
const box = (x: number, y: number, w: number, h: number, fill = BG, r = 6, stroke = LINE) => (
  <rect key={`r${x}-${y}`} x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />
);
const dot = (x: number, y: number, r: number, fill = LINE) => <circle key={`c${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />;
const line = (d: string, stroke = INK, w = 3) => <path key={d} d={d} stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const chevron = (x: number, y: number) => line(`M${x} ${y}l5 5 5-5`);
const tick = (x: number, y: number, color = BG) => line(`M${x} ${y}l3 3 6-7`, color, 2.5);
const n = (count: number) => Array.from({ length: count }, (_, i) => i);
const field = (y = 50) => box(50, y, 140, 30);
const grid = (x: number, y: number, picked: number[]) =>
  n(20).map((i) => dot(x + (i % 5) * 18, y + Math.floor(i / 5) * 15, 4.5, picked.includes(i) ? AC : LINE));
const menu = (x: number, y: number, rows: number, hot: number) => [
  box(x, y, 100, rows * 20 + 12, BG, 8),
  ...n(rows).map((i) => (i === hot ? box(x + 6, y + 6 + i * 20, 88, 18, SOFT, 4, "none") : null)),
  ...n(rows).map((i) => bar(x + 16, y + 11 + i * 20, 58, i === hot ? AC : LINE)),
];
const windowBox = () => [box(40, 16, 160, 100)];

const THUMBS: Record<string, () => React.ReactNode> = {
  input: () => [bar(50, 36, 46), field(), bar(60, 61, 64), line("M130 57v16", AC, 2)],
  textarea: () => [bar(50, 22, 46), box(50, 38, 140, 66), bar(60, 50, 116), bar(60, 66, 100), bar(60, 82, 60), line("M176 96l8-8M182 96l2-2", LINE, 2)],
  select: () => [field(30), bar(60, 41, 56), chevron(166, 43), box(50, 66, 140, 48), bar(60, 76, 70, AC), bar(60, 94, 90)],
  switch: () => [box(84, 49, 72, 36, AC, 18, AC), dot(138, 67, 13, BG)],
  checkbox: () => n(3).map((i) => <g key={i}>{box(70, 32 + i * 26, 14, 14, i < 2 ? AC : BG, 4)}{i < 2 && tick(73, 39 + i * 26)}{bar(94, 35 + i * 26, 76)}</g>),
  radio: () => n(3).map((i) => <g key={i}><circle cx="78" cy={39 + i * 26} r="8" fill={BG} stroke={i === 0 ? AC : LINE} strokeWidth="2" />{i === 0 && dot(78, 39, 4, AC)}{bar(96, 35 + i * 26, 74)}</g>),
  combobox: () => [field(24), line("M64 39a5 5 0 1 0 .1 0M68 43l4 4", INK, 2), bar(82, 35, 44, INK), ...menu(50, 58, 3, 0)],
  colorpicker: () => [...n(10).map((i) => box(68 + (i % 5) * 22, 74 + Math.floor(i / 5) * 22, 16, 16, c((i % 8) + 1), 4, "none")), box(68, 26, 104, 36, "var(--chart-1)", 6, "none")],
  field: () => [bar(50, 26, 56, INK), field(42), bar(60, 53, 70), bar(50, 82, 110), bar(50, 98, 40, RED)],
  numberinput: () => [box(70, 50, 100, 32), line("M84 66h10M146 66h10M151 61v10"), bar(108, 62, 24, INK), line("M104 50v32M136 50v32", LINE, 1)],
  otpinput: () => n(4).map((i) => <g key={i}>{box(58 + i * 32, 48, 26, 34, i === 2 ? SOFT : BG, 6, i === 2 ? AC : LINE)}{i < 2 && dot(71 + i * 32, 65, 4, INK)}</g>),
  taginput: () => [box(38, 48, 164, 36), ...n(2).map((i) => <g key={i}>{box(46 + i * 52, 56, 46, 20, SOFT, 4, AC)}{line(`M${80 + i * 52} 62l8 8m0-8l-8 8`, AC, 1.5)}{bar(52 + i * 52, 62, 22, AC)}</g>), line("M156 57v18", INK, 2)],
  fileupload: () => [<rect key="d" x="56" y="24" width="128" height="84" rx="10" stroke={LINE} strokeWidth="2" strokeDasharray="6 6" />, line("M120 74V46m-11 11 11-11 11 11", AC, 4), bar(92, 86, 56)],
  segmented: () => [box(46, 50, 148, 32, MUTE, 8), box(50, 54, 48, 24, BG, 5), bar(60, 62, 28, AC), bar(108, 62, 28), bar(154, 62, 28)],
  rating: () => n(5).map((i) => <path key={i} transform={`translate(${52 + i * 34} 65)`} d="M0-14 4-4.5 14-4 6 3 9 13 0 7-9 13-6 3-14-4-4-4.5Z" fill={i < 3 ? "var(--ui-warning)" : BG} stroke={i < 3 ? "var(--ui-warning)" : LINE} strokeWidth="1.5" />),
  slider: () => [bar(48, 62, 144), bar(48, 62, 88, AC), <circle key="k" cx="136" cy="66" r="11" fill={BG} stroke={AC} strokeWidth="3" />],
  filterchip: () => [box(36, 52, 62, 26, SOFT, 13, AC), tick(48, 65, AC), bar(64, 61, 24, AC), box(104, 52, 50, 26, BG, 13), bar(116, 61, 26), box(160, 52, 44, 26, BG, 13), bar(171, 61, 22)],
  datepicker: () => [field(14), box(64, 21, 14, 14, BG, 2, INK), bar(86, 25, 60, INK), box(64, 50, 112, 72), grid(84, 64, [7])],
  timepicker: () => [box(68, 20, 104, 92, BG, 8), box(116, 56, 48, 20, SOFT, 4, "none"), box(76, 56, 36, 20, SOFT, 4, "none"), ...n(4).flatMap((i) => [bar(84, 30 + i * 20, 20, i === 1 ? AC : LINE), bar(130, 30 + i * 20, 20, i === 1 ? AC : LINE)])],
  datetimepicker: () => [box(36, 22, 168, 90, BG, 8), grid(54, 46, [12]), bar(52, 31, 56, INK), line("M146 22v90", LINE, 1), ...n(3).map((i) => bar(160, 40 + i * 24, 28, i === 1 ? AC : LINE))],
  daterangepicker: () => [box(26, 30, 90, 74), box(124, 30, 90, 74), box(58, 44, 50, 14, SOFT, 7, "none"), box(132, 59, 50, 14, SOFT, 7, "none"), grid(34, 51, [3, 4]), grid(132, 51, [5, 6])],
  calendar: () => [box(62, 14, 116, 102, BG, 8), bar(92, 26, 56, INK), line("M76 26l-4 4 4 4M164 26l4 4-4 4", INK, 2), grid(84, 52, [8])],
  button: () => [box(70, 48, 100, 34, AC, 6, AC), bar(94, 61, 52, BG)],
  copybutton: () => [box(36, 50, 168, 32, MUTE), bar(48, 62, 90, INK), box(162, 56, 16, 18, BG, 3, INK), box(168, 62, 16, 18, BG, 3, AC)],
  link: () => [bar(48, 48, 144), bar(48, 66, 36), bar(92, 66, 60, AC), line("M92 79h60", AC, 1.5), line("M160 74l10-10m-8 0h8v8", AC, 2)],
  toggle: () => [box(68, 48, 34, 34, SOFT, 6, AC), box(103, 48, 34, 34), box(138, 48, 34, 34), line("M80 57v16h6a4 4 0 0 0 0-8h-6 5a4 4 0 0 0 0-8z", AC, 2.5), line("M123 57l-6 16M117 57h8M115 73h8", INK, 2), line("M150 57v9a5 5 0 0 0 10 0v-9M148 75h14", INK, 2)],
  badge: () => [box(40, 54, 52, 22, "var(--ui-success-subtle)", 11, "var(--ui-success)"), box(100, 54, 52, 22, "var(--ui-warning-subtle)", 11, "var(--ui-warning)"), box(160, 54, 40, 22, "var(--ui-danger-subtle)", 11, RED)],
  card: () => [box(58, 16, 124, 100, BG, 10), box(68, 26, 104, 38, MUTE, 4, "none"), bar(68, 74, 70, INK), bar(68, 90, 96), bar(68, 104, 60)],
  separator: () => [bar(60, 34, 120, INK), bar(60, 48, 90), line("M50 66h140", AC, 2), bar(60, 80, 120), bar(60, 94, 76)],
  table: () => [box(40, 24, 160, 84), bar(52, 35, 40, INK), bar(112, 35, 40, INK), ...n(3).flatMap((i) => [line(`M40 ${52 + i * 19}h160`, LINE, 1), bar(52, 58 + i * 19, 44), bar(112, 58 + i * 19, 70)])],
  emptystate: () => [<circle key="o" cx="120" cy="44" r="20" stroke={LINE} strokeWidth="3" strokeDasharray="5 5" />, bar(86, 76, 68, INK), bar(70, 90, 100), box(96, 104, 48, 16, AC, 4, AC)],
  spinner: () => [<circle key="o" cx="120" cy="65" r="24" stroke={LINE} strokeWidth="6" />, line("M120 41a24 24 0 0 1 24 24", AC, 6)],
  skeleton: () => [dot(72, 46, 18, MUTE), box(100, 32, 90, 10, MUTE, 5, "none"), box(100, 52, 60, 10, MUTE, 5, "none"), box(54, 76, 136, 34, MUTE, 6, "none")],
  progress: () => [bar(48, 44, 60, INK), bar(172, 44, 20), bar(48, 60, 144, LINE, 12), bar(48, 60, 100, AC, 12), bar(48, 82, 90)],
  alert: () => [box(38, 40, 164, 52, "var(--ui-warning-subtle)", 8, "var(--ui-warning)"), line("M60 54l10 18H50z", "var(--ui-warning)", 2.5), bar(82, 53, 84, INK), bar(82, 71, 104)],
  toast: () => [...windowBox(), box(88, 74, 104, 34, BG, 6, "var(--ui-success)"), dot(102, 91, 7, "var(--ui-success)"), tick(98, 91), bar(116, 87, 62, INK)],
  avatar: () => n(3).map((i) => <circle key={i} cx={94 + i * 26} cy="65" r="22" fill={c(i + 1)} stroke={BG} strokeWidth="4" />),
  chatbubble: () => [box(44, 28, 110, 32, MUTE, 14, "none"), bar(58, 40, 80, INK), box(92, 72, 104, 32, AC, 14, "none"), bar(106, 84, 70, BG)],
  kbd: () => [box(62, 48, 44, 36), box(134, 48, 36, 36), line("M113 66h14M120 59v14", INK, 2), bar(72, 62, 24, INK), line("M147 74V58l12 16V58", INK, 2.5)],
  accordion: () => [box(48, 20, 144, 26), bar(60, 29, 60, INK), chevron(172, 30), box(48, 50, 144, 48), bar(60, 59, 70, AC), line("M172 65l5-5 5 5"), bar(60, 76, 110), bar(60, 86, 80), box(48, 102, 144, 20), bar(60, 108, 50, INK)],
  collapse: () => [box(48, 42, 144, 30), bar(60, 53, 70, INK), chevron(172, 54), <rect key="d" x="48" y="78" width="144" height="34" rx="6" stroke={LINE} strokeDasharray="5 5" />, bar(60, 91, 90)],
  stat: () => [box(56, 26, 128, 80, BG, 8), bar(70, 40, 50), bar(70, 58, 70, INK, 18), line("M70 94l10-8 8 4 14-12", "var(--ui-success)", 3), bar(112, 88, 40, "var(--ui-success)")],
  timeline: () => [line("M70 30v72", LINE, 2), ...n(3).flatMap((i) => [dot(70, 30 + i * 36, 7, i < 2 ? AC : LINE), bar(88, 24 + i * 36, 56, INK), bar(88, 38 + i * 36, 92)])],
  list: () => n(3).flatMap((i) => [box(50, 24 + i * 30, 140, 26), dot(66, 37 + i * 30, 7, c(i + 1)), bar(82, 33 + i * 30, 70)]),
  tree: () => [line("M72 40v54h16M72 66h16", LINE, 2), box(62, 24, 18, 14, SOFT, 3, AC), bar(88, 27, 60, INK), box(92, 59, 14, 12, BG, 3), bar(114, 61, 52), box(92, 88, 14, 12, BG, 3), bar(114, 90, 68)],
  carousel: () => [box(26, 36, 30, 58, MUTE), box(64, 26, 112, 78, SOFT, 8, AC), box(184, 36, 30, 58, MUTE), line("M80 60l-6 6 6 6M160 60l6 6-6 6", AC, 2.5), dot(108, 116, 4, AC), dot(120, 116, 4), dot(132, 116, 4)],
  aura: () => [<rect key="a" x="62" y="30" width="116" height="72" rx="12" stroke={AC} strokeWidth="4" />, box(68, 36, 104, 60, BG, 8), bar(82, 52, 56, INK), bar(82, 70, 76)],
  diff: () => [box(52, 24, 136, 84, BG, 8), box(52, 24, 68, 84, SOFT, 8, "none"), line("M120 24v84", AC, 3), dot(120, 66, 9, AC)],
  hover3d: () => [<path key="c" d="M66 38l112-14v84l-112-14z" fill={BG} stroke={LINE} strokeWidth="2" />, bar(82, 54, 60, INK), bar(82, 72, 76)],
  hovergallery: () => [box(52, 24, 136, 84, SOFT, 8, AC), ...n(4).map((i) => bar(60 + i * 32, 94, 24, i === 1 ? AC : LINE))],
  countdown: () => n(3).flatMap((i) => [box(52 + i * 50, 42, 36, 40, BG, 6), bar(60 + i * 50, 56, 20, i === 2 ? AC : INK, 12), bar(58 + i * 50, 92, 24), i < 2 ? line(`M${95 + i * 50} 56v.5m0 12v.5`) : null]),
  tabs: () => [bar(52, 42, 36, AC), bar(102, 42, 36), bar(152, 42, 36), line("M48 58h144", LINE, 1), line("M50 58h40", AC, 3), bar(52, 74, 130), bar(52, 90, 90)],
  stepper: () => [line("M64 58h112", LINE, 3), line("M64 58h56", AC, 3), ...n(3).map((i) => <circle key={i} cx={64 + i * 56} cy="58" r="13" fill={i < 1 ? AC : BG} stroke={i < 2 ? AC : LINE} strokeWidth="2.5" />), tick(60, 58), dot(120, 58, 4, AC), ...n(3).map((i) => bar(46 + i * 56, 82, 36))],
  breadcrumb: () => [bar(36, 61, 36), line("M82 60l5 5-5 5", LINE, 2), bar(98, 61, 44), line("M152 60l5 5-5 5", LINE, 2), bar(168, 61, 40, AC)],
  pagination: () => [line("M46 60l-6 6 6 6M194 60l6 6-6 6"), ...n(4).map((i) => box(58 + i * 32, 52, 26, 28, i === 1 ? AC : BG, 6, i === 1 ? AC : LINE))],
  dropdown: () => [box(70, 14, 66, 26, AC, 5, AC), bar(80, 23, 30, BG), line("M118 25l5 5 5-5", BG, 2), ...menu(70, 46, 3, 1)],
  modal: () => [box(30, 12, 180, 108, MUTE, 6), box(58, 28, 124, 76, BG, 8), bar(70, 40, 60, INK), line("M164 40l8 8m0-8l-8 8"), bar(70, 58, 100), bar(70, 72, 72), box(134, 82, 38, 15, AC, 4, AC)],
  drawer: () => [box(40, 16, 160, 100, MUTE), box(130, 16, 70, 100, BG, 0), bar(142, 30, 44, INK), bar(142, 50, 46), bar(142, 66, 32), box(142, 90, 46, 15, AC, 4, AC)],
  popover: () => [box(92, 90, 56, 24, BG, 5), bar(104, 98, 32, INK), box(60, 20, 120, 56, BG, 8), line("M112 76l8 8 8-8", LINE, 1.5), bar(72, 34, 60, INK), bar(72, 50, 94), bar(72, 62, 70)],
  tooltip: () => [box(72, 34, 96, 30, INK, 6, "none"), <path key="a" d="M112 64h16l-8 9z" fill={INK} />, bar(86, 45, 68, BG), dot(120, 94, 14, SOFT), line("M120 92v7m0-12v.5", AC, 3)],
  navbar: () => [...windowBox(), line("M40 44h160", LINE, 1), dot(56, 30, 7, AC), bar(74, 26, 24), bar(108, 26, 24), bar(160, 26, 28, INK), bar(56, 62, 90, INK), bar(56, 80, 126)],
  sidebar: () => [...windowBox(), box(40, 16, 56, 100, MUTE, 6), box(46, 46, 44, 16, SOFT, 4, "none"), ...n(4).map((i) => bar(52, 30 + i * 20, 32, i === 1 ? AC : LINE)), bar(110, 30, 66, INK), bar(110, 48, 76), bar(110, 64, 50)],
  command: () => [box(48, 14, 144, 104, BG, 10), line("M64 27a5 5 0 1 0 .1 0M68 31l4 4", INK, 2), bar(82, 27, 50), line("M48 44h144", LINE, 1), box(56, 52, 128, 18, SOFT, 4, "none"), bar(66, 57, 70, AC), bar(66, 80, 90), bar(66, 100, 56), box(160, 96, 22, 14, BG, 3)],
  contextmenu: () => [...menu(92, 34, 3, 0), <path key="p" d="M70 22l20 8-9 3-3 9z" fill={INK} />],
  alertdialog: () => [box(30, 12, 180, 108, MUTE, 6), box(58, 26, 124, 80, BG, 8), dot(78, 46, 10, "var(--ui-danger-subtle)"), line("M78 41v6m0 4v.5", RED, 2.5), bar(96, 42, 66, INK), bar(70, 66, 100), box(96, 82, 32, 15, BG, 4), box(134, 82, 38, 15, RED, 4, RED)],
  menubar: () => [box(40, 18, 160, 26), box(50, 22, 34, 18, SOFT, 4, "none"), bar(56, 27, 22, AC), bar(96, 27, 22), bar(132, 27, 22), bar(168, 27, 22), ...menu(50, 50, 3, 1)],
  megamenu: () => [box(30, 18, 180, 24), bar(42, 26, 30, AC), bar(84, 26, 30), bar(126, 26, 30), box(30, 48, 180, 68, BG, 8), ...n(3).flatMap((i) => [bar(44 + i * 56, 60, 34, INK), bar(44 + i * 56, 78, 40), bar(44 + i * 56, 94, 28)])],
  form: () => [bar(58, 16, 40, INK), box(58, 30, 124, 22), bar(58, 60, 56, INK), box(58, 74, 124, 22), box(58, 104, 52, 18, AC, 4, AC)],
};

const ALIAS: Record<string, string> = { stars: "rating", check: "checkbox", banner: "alert", dialog: "alertdialog" };

/** Pratinjau kerangka untuk kartu komponen dan halaman. */
export function Thumb({ id }: { id: string }) {
  const draw = THUMBS[ALIAS[id] ?? id] ?? THUMBS.card;
  return (
    <svg viewBox="0 0 240 130" width="240" height="130" aria-hidden="true" fill="none">
      {draw()}
    </svg>
  );
}
