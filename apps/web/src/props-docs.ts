export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
  required?: boolean;
}

export interface ComponentDoc {
  component: string;
  /** Catatan tambahan (mis. prop HTML native yang diteruskan) */
  note?: string;
  props: PropDoc[];
}

const SIZE: Pick<PropDoc, "type" | "default"> = { type: '"sm" | "md" | "lg"', default: '"md"' };
const CLASS: PropDoc = { name: "className", type: "string", description: "Class CSS tambahan untuk elemen root." };
const FIELD_COMMON: PropDoc[] = [
  { name: "label", type: "string", description: "Label teks di atas field." },
  { name: "helperText", type: "string", description: "Teks bantuan di bawah field. Disembunyikan saat `error` terisi." },
  { name: "error", type: "string", description: "Pesan error validasi. Mengubah border menjadi merah dan menandai `aria-invalid`." },
  { name: "size", ...SIZE, description: "Ukuran kontrol: 32px, 40px, atau 48px." },
];
const VALUE_PROPS = (el: "input" | "textarea" | "select"): PropDoc[] => [
  { name: "value", type: "string", description: "Nilai terkontrol. Gunakan bersama `onChange`." },
  { name: "defaultValue", type: "string", description: "Nilai awal untuk mode uncontrolled. Diabaikan jika `value` diisi." },
  { name: "onChange", type: el === "input" ? "ChangeEventHandler<HTMLInputElement>" : el === "textarea" ? "ChangeEventHandler<HTMLTextAreaElement>" : "ChangeEventHandler<HTMLSelectElement>", description: "Dipanggil setiap nilai berubah." },
  { name: "onValueChange", type: "(value: string) => void", description: "Callback ringkas yang langsung menerima string nilai baru, tanpa perlu membaca `e.target.value`." },
];
const PICKER_COMMON: PropDoc[] = [
  { name: "label", type: "string", description: "Label teks di atas picker." },
  { name: "placeholder", type: "string", description: "Teks saat belum ada nilai terpilih." },
  { name: "helperText", type: "string", description: "Teks bantuan di bawah picker." },
  { name: "error", type: "string", description: "Pesan error validasi." },
  { name: "size", ...SIZE, description: "Ukuran kontrol." },
  { name: "showPresets", type: "boolean", default: "true", description: "Tampilkan tombol pintasan cepat di dalam popover." },
  { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
  { name: "required", type: "boolean", default: "false", description: "Tandai field wajib diisi (tanda bintang pada label)." },
  { name: "isClearable", type: "boolean", default: "true", description: "Tampilkan tombol hapus (x) saat ada nilai." },
  { name: "id", type: "string", description: "ID elemen input." },
  CLASS,
];
const withPlaceholder = (def: string): PropDoc[] =>
  PICKER_COMMON.map((p) => (p.name === "placeholder" ? { ...p, default: def } : p));

export const PROPS_DOCS: Record<string, ComponentDoc[]> = {
  input: [
    {
      component: "Input",
      note: "Semua atribut <input> native (type, name, onChange, dst.) ikut diteruskan.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("input"),
        { name: "variant", type: '"default" | "filled" | "flushed"', default: '"default"', description: "Gaya tampilan input." },
        { name: "leftIcon", type: "ReactNode", description: "Ikon di sisi kiri." },
        { name: "rightIcon", type: "ReactNode", description: "Ikon di sisi kanan." },
        { name: "isClearable", type: "boolean", default: "false", description: "Tampilkan tombol hapus cepat jika ada nilai." },
        { name: "onClear", type: "() => void", description: "Dipanggil saat tombol hapus diklik." },
      ],
    },
  ],
  textarea: [
    {
      component: "Textarea",
      note: "Semua atribut <textarea> native (rows, maxLength, onChange, dst.) ikut diteruskan.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("textarea"),
        { name: "showCount", type: "boolean", default: "false", description: "Tampilkan penghitung karakter; menampilkan batas jika `maxLength` diisi." },
        { name: "resize", type: '"none" | "vertical" | "horizontal" | "both"', default: '"vertical"', description: "Perilaku resize handle." },
        { name: "autoResize", type: "boolean", default: "false", description: "Tinggi menyesuaikan isi secara otomatis; resize handle dinonaktifkan." },
        { name: "rows", type: "number", default: "3", description: "Jumlah baris awal." },
      ],
    },
  ],
  select: [
    {
      component: "Select",
      note: "Semua atribut <select> native ikut diteruskan.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("select"),
        { name: "placeholder", type: "string", description: "Teks opsi kosong (disabled). Jika value dan defaultValue kosong, placeholder otomatis menjadi pilihan awal." },
        { name: "options", type: "SelectOption[]", description: "Daftar opsi { label, value, disabled? }. Alternatifnya, gunakan children <option>." },
      ],
    },
  ],
  switch: [
    {
      component: "Switch",
      props: [
        { name: "label", type: "string", description: "Label di samping toggle." },
        { name: "description", type: "string", description: "Keterangan pelengkap di bawah label." },
        { name: "size", ...SIZE, description: "Ukuran toggle: 34×20, 44×24, atau 54×30." },
        { name: "labelPosition", type: '"left" | "right"', default: '"right"', description: "Posisi label relatif terhadap toggle." },
        { name: "checked", type: "boolean", description: "Status aktif (terkontrol)." },
        { name: "defaultChecked", type: "boolean", default: "false", description: "Status awal (tidak terkontrol)." },
        { name: "onChange", type: "(checked: boolean) => void", description: "Dipanggil saat status berubah." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "name", type: "string", description: "Atribut name pada input tersembunyi (untuk submit form)." },
        { name: "value", type: "string", description: "Nilai yang dikirim saat form disubmit dalam keadaan aktif." },
        { name: "required", type: "boolean", description: "Wajib aktif untuk validasi form native." },
        { name: "id / aria-*", type: "native", description: "Atribut input native lain ikut diteruskan ke input tersembunyi." },
        CLASS,
      ],
    },
  ],
  checkbox: [
    {
      component: "Checkbox",
      note: 'Semua atribut <input type="checkbox"> native ikut diteruskan.',
      props: [
        { name: "label", type: "ReactNode", description: "Label di samping checkbox." },
        { name: "description", type: "ReactNode", description: "Keterangan pelengkap." },
        { name: "size", ...SIZE, description: "Ukuran: 16px, 20px, atau 24px." },
        { name: "indeterminate", type: "boolean", default: "false", description: "Status antara (strip) saat sebagian anak terpilih. Juga menyetel aria-checked=\"mixed\" dan properti DOM indeterminate." },
        { name: "checked", type: "boolean", description: "Status terpilih (terkontrol)." },
        { name: "defaultChecked", type: "boolean", default: "false", description: "Status awal (tidak terkontrol)." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "Dipanggil saat status berubah." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Callback ringkas yang langsung menerima status checked baru." },
        { name: "name / value / required", type: "native", description: "Atribut input native untuk submit form dan validasi; ikut diteruskan." },
      ],
    },
  ],
  radio: [
    {
      component: "RadioGroup",
      props: [
        { name: "children", type: "ReactNode", required: true, description: "Item <Radio />." },
        { name: "value", type: "string", description: "Nilai terpilih (terkontrol)." },
        { name: "defaultValue", type: "string", description: "Nilai awal (tidak terkontrol)." },
        { name: "onChange", type: "(value: string) => void", description: "Dipanggil saat pilihan berubah." },
        { name: "name", type: "string", description: "Atribut name untuk semua radio di grup." },
        { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Arah susunan opsi." },
        { name: "variant", type: '"default" | "card"', default: '"default"', description: "Radio biasa atau kartu interaktif." },
        { name: "size", ...SIZE, description: "Ukuran radio." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan semua opsi." },
        { name: "required", type: "boolean", default: "false", description: "Tandai grup wajib dipilih (validasi form native dan aria-required)." },
        { name: "aria-label", type: "string", description: "Label aksesibel untuk grup." },
        { name: "aria-labelledby", type: "string", description: "ID elemen yang melabeli grup." },
        CLASS,
      ],
    },
    {
      component: "Radio",
      props: [
        { name: "value", type: "string", required: true, description: "Nilai opsi." },
        { name: "label", type: "ReactNode", description: "Label teks." },
        { name: "description", type: "ReactNode", description: "Keterangan pelengkap." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan opsi ini." },
        CLASS,
      ],
    },
  ],
  filterchip: [
    {
      component: "FilterChip",
      props: [
        { name: "label", type: "ReactNode", required: true, description: "Teks chip." },
        { name: "active", type: "boolean", default: "false", description: "Status filter aktif (latar indigo)." },
        { name: "defaultActive", type: "boolean", default: "false", description: "Status awal untuk mode uncontrolled. Diabaikan jika `active` diisi." },
        { name: "onChange", type: "(active: boolean) => void", description: "Dipanggil dengan status baru saat chip diklik, di mode controlled maupun uncontrolled." },
        { name: "count", type: "number", description: "Angka counter di sisi kanan label." },
        { name: "icon", type: "ReactNode", description: "Ikon di sisi kiri." },
        { name: "size", ...SIZE, description: "Ukuran chip: 26px, 32px, atau 38px." },
        { name: "onClick", type: "() => void", description: "Dipanggil saat chip diklik / di-toggle." },
        { name: "onClear", type: "(e: MouseEvent) => void", description: "Handler tombol hapus (x) pada chip." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan chip." },
        CLASS,
      ],
    },
  ],
  datepicker: [
    {
      component: "DatePicker",
      props: [
        { name: "value", type: "string", default: '""', description: "Tanggal terpilih, format YYYY-MM-DD." },
        { name: "defaultValue", type: "string", description: "Nilai awal untuk mode uncontrolled. Diabaikan jika `value` diisi." },
        { name: "onChange", type: "(date: string) => void", description: "Dipanggil saat tanggal berubah." },
        { name: "minDate", type: "string", description: "Batas tanggal minimal (YYYY-MM-DD)." },
        { name: "maxDate", type: "string", description: "Batas tanggal maksimal (YYYY-MM-DD)." },
        { name: "isDateDisabled", type: "(date: string) => boolean", description: "Nonaktifkan tanggal tertentu secara kustom (mis. akhir pekan atau hari libur)." },
        { name: "firstDayOfWeek", type: "0 | 1", default: "0", description: "Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin." },
        { name: "formatDisplay", type: "(dateStr: string) => string", description: "Format tampilan kustom di dalam input." },
        ...withPlaceholder('"Pilih tanggal..."'),
      ],
    },
  ],
  timepicker: [
    {
      component: "TimePicker",
      props: [
        { name: "value", type: "string", default: '""', description: "Waktu terpilih, format HH:mm." },
        { name: "defaultValue", type: "string", description: "Nilai awal untuk mode uncontrolled. Diabaikan jika `value` diisi." },
        { name: "onChange", type: "(time: string) => void", description: "Dipanggil saat waktu berubah." },
        { name: "use12Hours", type: "boolean", default: "false", description: "Gunakan format 12 jam (AM/PM)." },
        { name: "minuteStep", type: "number", default: "1", description: "Kelipatan menit pada kolom menit." },
        ...withPlaceholder('"Pilih waktu..."'),
      ],
    },
  ],
  datetimepicker: [
    {
      component: "DateTimePicker",
      props: [
        { name: "value", type: "string", default: '""', description: 'Tanggal & waktu, format "YYYY-MM-DD HH:mm".' },
        { name: "defaultValue", type: "string", description: "Nilai awal untuk mode uncontrolled. Diabaikan jika `value` diisi." },
        { name: "onChange", type: "(dateTime: string) => void", description: "Dipanggil saat tanggal atau waktu berubah." },
        { name: "minDate", type: "string", description: "Batas tanggal minimal (YYYY-MM-DD)." },
        { name: "maxDate", type: "string", description: "Batas tanggal maksimal (YYYY-MM-DD)." },
        { name: "isDateDisabled", type: "(date: string) => boolean", description: "Nonaktifkan tanggal tertentu secara kustom (mis. akhir pekan atau hari libur)." },
        { name: "firstDayOfWeek", type: "0 | 1", default: "0", description: "Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin." },
        { name: "use12Hours", type: "boolean", default: "false", description: "Gunakan format 12 jam (AM/PM)." },
        { name: "formatDisplay", type: "(dateTimeStr: string) => string", description: "Format tampilan kustom di dalam input." },
        ...withPlaceholder('"Pilih tanggal & waktu..."'),
      ],
    },
  ],
  daterangepicker: [
    {
      component: "DateRangePicker",
      props: [
        { name: "label", type: "string", description: "Label di atas picker." },
        { name: "value", type: "{ startDate: string; endDate: string }", description: "Rentang aktif (YYYY-MM-DD)." },
        { name: "defaultValue", type: "{ startDate: string; endDate: string }", description: "Rentang awal untuk mode uncontrolled." },
        { name: "onChange", type: "(range: DateRange) => void", description: "Dipanggil saat rentang berubah." },
        { name: "minDate", type: "string", description: "Batas tanggal minimal (YYYY-MM-DD)." },
        { name: "maxDate", type: "string", description: "Batas tanggal maksimal (YYYY-MM-DD)." },
        { name: "firstDayOfWeek", type: "0 | 1", default: "0", description: "Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan picker." },
        CLASS,
      ],
    },
  ],
  calendar: [
    {
      component: "Calendar",
      props: [
        { name: "mode", type: '"single" | "range"', default: '"single"', description: "Pilih satu tanggal atau rentang tanggal." },
        { name: "value", type: "string", description: "Tanggal terpilih (YYYY-MM-DD) untuk mode single." },
        { name: "defaultValue", type: "string", description: "Tanggal awal untuk mode single (uncontrolled)." },
        { name: "onChange", type: "(date: string) => void", description: "Dipanggil saat tanggal dipilih (mode single)." },
        { name: "rangeValue", type: "{ startDate: string; endDate: string }", description: "Rentang aktif untuk mode range." },
        { name: "defaultRangeValue", type: "{ startDate: string; endDate: string }", description: "Rentang awal untuk mode range (uncontrolled)." },
        { name: "onRangeChange", type: "(range: DateRangeValue) => void", description: "Dipanggil saat rentang berubah (mode range)." },
        { name: "minDate", type: "string", description: "Batas tanggal minimal (YYYY-MM-DD)." },
        { name: "maxDate", type: "string", description: "Batas tanggal maksimal (YYYY-MM-DD)." },
        { name: "firstDayOfWeek", type: "0 | 1", default: "0", description: "Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin." },
        { name: "isDateDisabled", type: "(date: string) => boolean", description: "Nonaktifkan tanggal tertentu secara kustom (mis. akhir pekan atau hari libur)." },
        { name: "showTodayButton", type: "boolean", default: "true", description: "Tampilkan tombol “Hari ini”." },
        { name: "showClearButton", type: "boolean", default: "false", description: "Tampilkan tombol hapus / reset." },
        { name: "onClear", type: "() => void", description: "Dipanggil saat tombol hapus diklik." },
        CLASS,
      ],
    },
  ],
  button: [
    {
      component: "Button",
      note: "Semua atribut <button> native (type, onClick, dst.) ikut diteruskan; ref diteruskan ke elemen button.",
      props: [
        { name: "variant", type: '"primary" | "secondary" | "outline" | "ghost"', default: '"primary"', description: "Gaya visual tombol. Gunakan hanya satu primary per section." },
        { name: "size", ...SIZE, description: "Ukuran tombol: 32px, 40px, atau 48px." },
        { name: "isLoading", type: "boolean", default: "false", description: "Tampilkan spinner dan nonaktifkan tombol." },
        { name: "leftIcon", type: "ReactNode", description: "Ikon sebelum teks." },
        { name: "rightIcon", type: "ReactNode", description: "Ikon setelah teks." },
        { name: "fullWidth", type: "boolean", default: "false", description: "Lebarkan tombol memenuhi container." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan tombol." },
      ],
    },
  ],
  badge: [
    {
      component: "Badge",
      props: [
        { name: "variant", type: '"default" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline"', default: '"default"', description: "Gaya visual badge." },
        { name: "size", ...SIZE, description: "Ukuran badge: 20px, 24px, atau 28px." },
        { name: "dot", type: "boolean", default: "false", description: "Tampilkan titik indikator status." },
        { name: "ping", type: "boolean", default: "false", description: "Titik berkedip (hanya berlaku bersama `dot`)." },
        { name: "icon", type: "ReactNode", description: "Ikon di sisi kiri teks." },
        { name: "onRemove", type: "() => void", description: "Jika diisi, tampilkan tombol hapus (x) dan panggil handler ini saat diklik." },
      ],
    },
  ],
  card: [
    {
      component: "Card",
      props: [
        { name: "variant", type: '"default" | "outline" | "ghost"', default: '"default"', description: "Gaya permukaan kartu." },
        { name: "hoverable", type: "boolean", default: "false", description: "Aktifkan efek hover: naik 2px dan shadow." },
      ],
    },
    {
      component: "CardTitle",
      props: [{ name: "as", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h3"', description: "Elemen heading yang dirender." }],
    },
    {
      component: "CardHeader / CardDescription / CardContent / CardFooter",
      note: "Tidak punya prop khusus; menerima atribut HTML standar dan className.",
      props: [],
    },
  ],
  accordion: [
    {
      component: "Accordion",
      props: [
        { name: "type", type: '"single" | "multiple"', default: '"single"', description: "Satu panel terbuka atau beberapa sekaligus." },
        { name: "collapsible", type: "boolean", default: "true", description: 'Pada type="single", izinkan menutup panel yang sedang terbuka.' },
        { name: "value", type: "string | string[]", description: "Panel terbuka (terkontrol)." },
        { name: "defaultValue", type: "string | string[]", description: "Panel yang terbuka di awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Dipanggil saat panel terbuka/tertutup." },
      ],
    },
    {
      component: "AccordionItem",
      props: [
        { name: "value", type: "string", required: true, description: "Identitas unik item." },
        { name: "disabled", type: "boolean", description: "Nonaktifkan item." },
      ],
    },
    {
      component: "AccordionTrigger / AccordionContent",
      note: "Tidak punya prop khusus; menerima atribut button / div standar. Harus berada di dalam AccordionItem.",
      props: [],
    },
  ],
  avatar: [
    {
      component: "Avatar",
      props: [
        { name: "src", type: "string", description: "URL gambar. Jika tidak ada, `fallback` ditampilkan." },
        { name: "alt", type: "string", default: '"Avatar"', description: "Teks alternatif gambar." },
        { name: "name", type: "string", description: "Nama pengguna; dipakai untuk inisial saat gambar tidak ada (prioritas: fallback → name → alt)." },
        { name: "fallback", type: "ReactNode", description: "Konten cadangan (inisial / ikon)." },
        { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "Ukuran: 24, 32, 40, 48, atau 64px." },
        { name: "shape", type: '"circle" | "rounded" | "square"', default: '"circle"', description: "Bentuk avatar." },
        { name: "status", type: '"online" | "offline" | "busy" | "away"', description: "Indikator status di pojok avatar." },
      ],
    },
    {
      component: "AvatarGroup",
      props: [
        { name: "max", type: "number", description: "Jumlah avatar maksimal; sisanya diringkas menjadi “+N”." },
        { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "Ukuran semua avatar dalam grup." },
      ],
    },
  ],
  kbd: [
    {
      component: "Kbd",
      props: [{ name: "size", ...SIZE, description: "Ukuran tombol keyboard." }],
    },
  ],
  chatbubble: [
    {
      component: "ChatBubble",
      props: [{ name: "placement", type: '"start" | "end"', default: '"start"', description: "Sisi bubble: kiri (lawan bicara) atau kanan (pengguna)." }],
    },
    {
      component: "ChatBubbleMessage",
      props: [{ name: "variant", type: '"default" | "primary" | "secondary" | "muted"', default: '"default"', description: "Gaya latar pesan." }],
    },
    {
      component: "ChatBubbleHeader / ChatBubbleFooter",
      note: "Tidak punya prop khusus; menerima atribut div standar.",
      props: [],
    },
  ],
};

// Halaman accordion & collapse berbagi dokumentasi yang sama.
PROPS_DOCS.collapse = PROPS_DOCS.accordion;
