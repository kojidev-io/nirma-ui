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
const CHILDREN = (description = "Konten di dalam komponen."): PropDoc => ({ name: "children", type: "ReactNode", description });
const STYLE: PropDoc = { name: "style", type: "CSSProperties", description: "Inline style untuk elemen utama." };
const NATIVE_FIELD: PropDoc[] = [
  { name: "id", type: "string", description: "ID elemen; berguna untuk menghubungkan label eksternal." },
  { name: "name", type: "string", description: "Nama field untuk submit form." },
  { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan field." },
  { name: "required", type: "boolean", default: "false", description: "Wajib diisi; menampilkan tanda bintang pada label dan memicu validasi form native." },
  { name: "readOnly", type: "boolean", default: "false", description: "Hanya baca; nilai tidak bisa diubah tetapi tetap bisa difokus." },
];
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
      note: "Semua atribut <input> native ikut diteruskan; ref diteruskan ke elemen <input>.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("input"),
        { name: "placeholder", type: "string", description: "Teks petunjuk saat input kosong." },
        { name: "type", type: "HTMLInputTypeAttribute", default: '"text"', description: "Tipe input native (text, email, password, number, dst.)." },
        ...NATIVE_FIELD,
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen <input> (bukan wrapper)." },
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
      note: "Semua atribut <textarea> native ikut diteruskan; ref diteruskan ke elemen <textarea>.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("textarea"),
        { name: "placeholder", type: "string", description: "Teks petunjuk saat textarea kosong." },
        { name: "maxLength", type: "number", description: "Batas jumlah karakter; ditampilkan pada penghitung jika `showCount` aktif." },
        ...NATIVE_FIELD,
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen <textarea> (bukan wrapper)." },
        STYLE,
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
      note: "Semua atribut <select> native ikut diteruskan; ref diteruskan ke elemen <select>.",
      props: [
        ...FIELD_COMMON,
        ...VALUE_PROPS("select"),
        { name: "placeholder", type: "string", description: "Teks opsi kosong (disabled). Jika value dan defaultValue kosong, placeholder otomatis menjadi pilihan awal." },
        { name: "options", type: "SelectOption[]", description: "Daftar opsi { label, value, disabled? }. Alternatifnya, gunakan children <option>." },
        CHILDREN("Elemen <option> / <optgroup> manual sebagai alternatif `options`."),
        ...NATIVE_FIELD.filter((p) => p.name !== "readOnly"),
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen <select> (bukan wrapper)." },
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
      note: 'Semua atribut <input type="checkbox"> native ikut diteruskan; ref diteruskan ke <input>.',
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
        { name: "id", type: "string", description: "ID elemen <input>." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen <label> root." },
      ],
    },
  ],
  radio: [
    {
      component: "RadioGroup",
      props: [
        { ...CHILDREN("Item <Radio />."), required: true },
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
      note: "ref diteruskan ke elemen root.",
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
      note: "ref diteruskan ke elemen root.",
      props: [
        { name: "value", type: "string", default: '""', description: "Waktu terpilih, format HH:mm." },
        { name: "defaultValue", type: "string", description: "Nilai awal untuk mode uncontrolled. Diabaikan jika `value` diisi." },
        { name: "onChange", type: "(time: string) => void", description: "Dipanggil saat waktu berubah." },
        { name: "use12Hours", type: "boolean", default: "false", description: "Gunakan format 12 jam (AM/PM)." },
        { name: "minuteStep", type: "number", default: "1", description: "Kelipatan menit pada kolom menit." },
        ...withPlaceholder('"Pilih waktu..."'),
      ],
    },
    {
      component: "TimeView",
      note: "Panel pemilih waktu mandiri (dipakai di dalam TimePicker dan DateTimePicker); bisa dipakai langsung tanpa popover.",
      props: [
        { name: "value", type: "string", description: "Waktu aktif, format HH:mm." },
        { name: "onChange", type: "(time: string) => void", description: "Dipanggil saat waktu berubah." },
        { name: "use12Hours", type: "boolean", default: "false", description: "Gunakan format 12 jam (AM/PM)." },
        { name: "minuteStep", type: "number", default: "1", description: "Kelipatan menit pada kolom menit (1, 5, 10, 15)." },
        { name: "showPresets", type: "boolean", default: "true", description: "Tampilkan tombol pintasan cepat." },
        { name: "onConfirm", type: "() => void", description: "Dipanggil saat tombol Selesai diklik." },
        CLASS,
      ],
    },
  ],
  datetimepicker: [
    {
      component: "DateTimePicker",
      note: "ref diteruskan ke elemen root.",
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
        { name: "isDateDisabled", type: "(date: string) => boolean", description: "Nonaktifkan tanggal tertentu secara kustom (mis. akhir pekan atau hari libur)." },
        { name: "formatDisplay", type: "(dateStr: string) => string", description: "Format tampilan kustom untuk tanggal mulai dan selesai." },
        { name: "startPlaceholder", type: "string", default: '"Mulai"', description: "Teks saat tanggal mulai belum dipilih." },
        { name: "endPlaceholder", type: "string", default: '"Selesai"', description: "Teks saat tanggal selesai belum dipilih." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah picker." },
        { name: "error", type: "string", description: "Pesan error validasi." },
        { name: "size", ...SIZE, description: "Ukuran trigger." },
        { name: "showPresets", type: "boolean", default: "true", description: "Tampilkan tombol pintasan cepat (7/30/90 hari, bulan ini)." },
        { name: "required", type: "boolean", default: "false", description: "Tandai field wajib diisi (tanda bintang pada label)." },
        { name: "isClearable", type: "boolean", default: "true", description: "Tampilkan tombol hapus (x) saat ada nilai." },
        { name: "id", type: "string", description: "ID elemen root." },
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
        { name: "variant", type: '"primary" | "secondary" | "outline" | "ghost" | "danger"', default: '"primary"', description: "Gaya visual tombol. Gunakan hanya satu primary per section." },
        { name: "size", ...SIZE, description: "Ukuran tombol: 32px, 40px, atau 48px." },
        { name: "isLoading", type: "boolean", default: "false", description: "Tampilkan spinner dan nonaktifkan tombol." },
        { name: "leftIcon", type: "ReactNode", description: "Ikon sebelum teks." },
        { name: "rightIcon", type: "ReactNode", description: "Ikon setelah teks." },
        { name: "fullWidth", type: "boolean", default: "false", description: "Lebarkan tombol memenuhi container." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan tombol." },
        { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Tipe tombol native." },
        { name: "onClick", type: "MouseEventHandler<HTMLButtonElement>", description: "Dipanggil saat tombol diklik." },
        CHILDREN("Teks / konten tombol."),
        CLASS,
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
        CHILDREN("Teks badge."),
        CLASS,
      ],
      note: "Atribut <span> native lain ikut diteruskan; ref diteruskan ke elemen <span>.",
    },
  ],
  card: [
    {
      component: "Card",
      props: [
        { name: "variant", type: '"default" | "outline" | "ghost"', default: '"default"', description: "Gaya permukaan kartu." },
        { name: "hoverable", type: "boolean", default: "false", description: "Aktifkan efek hover: naik 2px dan shadow." },
        CHILDREN("Isi kartu (CardHeader, CardContent, CardFooter, dst.)."),
        CLASS,
      ],
    },
    {
      component: "CardTitle",
      props: [
        { name: "as", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', default: '"h3"', description: "Elemen heading yang dirender." },
        CHILDREN("Teks judul."),
        CLASS,
      ],
    },
    {
      component: "CardHeader / CardDescription / CardContent / CardFooter",
      note: "Tidak punya prop khusus; menerima children, className, dan atribut HTML standar; ref diteruskan ke elemen root.",
      props: [],
    },
  ],
  table: [
    {
      component: "Table",
      note: "Dibangun di atas @tanstack/react-table v8. Kolom memakai ColumnDef TanStack; createColumnHelper, ColumnDef, SortingState, dan RowSelectionState di-re-export dari paket ini.",
      props: [
        { name: "data", type: "TData[]", required: true, description: "Array data baris." },
        { name: "columns", type: "ColumnDef<TData>[]", required: true, description: "Definisi kolom. Atur `enableSorting: false` pada kolom tertentu untuk mematikan sorting-nya." },
        { name: "enableSorting", type: "boolean", default: "true", description: "Aktifkan pengurutan lewat klik header kolom." },
        { name: "selectable", type: "boolean", default: "false", description: "Tambahkan kolom checkbox untuk memilih baris (termasuk pilih semua di halaman aktif)." },
        { name: "onSelectionChange", type: "(rows: TData[]) => void", description: "Dipanggil dengan data baris terpilih setiap pilihan berubah." },
        { name: "searchable", type: "boolean", default: "false", description: "Tampilkan kotak pencarian global yang menyaring semua kolom." },
        { name: "searchPlaceholder", type: "string", default: '"Cari..."', description: "Placeholder kotak pencarian." },
        { name: "pagination", type: "boolean", default: "false", description: "Aktifkan pagination di bawah tabel." },
        { name: "pageSize", type: "number", default: "10", description: "Jumlah baris per halaman." },
        { name: "pageSizeOptions", type: "number[]", description: "Pilihan baris per halaman; jika kosong pemilih disembunyikan." },
        { name: "size", ...SIZE, description: "Kepadatan baris." },
        { name: "striped", type: "boolean", default: "false", description: "Warna selang-seling pada baris." },
        { name: "hoverable", type: "boolean", default: "true", description: "Efek hover pada baris." },
        { name: "bordered", type: "boolean", default: "false", description: "Garis pemisah antar kolom." },
        { name: "stickyHeader", type: "boolean", default: "false", description: "Header menempel saat di-scroll; tinggi maksimum diatur lewat CSS var `--table-max-height` (default 420px)." },
        { name: "isLoading", type: "boolean", default: "false", description: "Tampilkan skeleton sebagai pengganti baris data." },
        { name: "emptyMessage", type: "ReactNode", default: '"Tidak ada data."', description: "Konten saat tidak ada baris (data kosong atau hasil pencarian kosong)." },
        { name: "caption", type: "ReactNode", description: "Judul tabel; juga dibaca screen reader." },
        { name: "getRowId", type: "(row: TData, index: number) => string", description: "Kunci unik tiap baris. Disarankan diisi agar pilihan baris tetap stabil saat data berubah." },
        { name: "onRowClick", type: "(row: TData) => void", description: "Dipanggil saat baris diklik." },
        { name: "resizableColumns", type: "boolean", default: "false", description: "Lebar kolom bisa diubah dengan menyeret (atau panah kiri/kanan) pada pegangan di tepi header; klik dua kali untuk mereset." },
        { name: "stickyFirstColumn", type: "boolean", default: "false", description: "Kolom pertama (setelah kolom checkbox/expander) tetap terlihat saat tabel di-scroll horizontal." },
        { name: "renderSubRow", type: "(row: TData) => ReactNode", description: "Jika diisi, setiap baris punya tombol expand yang menampilkan konten ini di bawah baris. Tidak untuk dipakai bersama `virtualize`." },
        { name: "virtualize", type: "boolean", default: "false", description: "Render hanya baris yang terlihat (windowing) untuk data besar; tinggi baris dianggap tetap." },
        { name: "rowHeight", type: "number", default: "44", description: "Tinggi tiap baris (px) pada mode `virtualize`." },
        { name: "height", type: "number", default: "400", description: "Tinggi area scroll (px) pada mode `virtualize`." },
        CLASS,
      ],
    },
  ],
  spinner: [
    {
      component: "Spinner",
      note: "Atribut <span> native lain ikut diteruskan; ref diteruskan ke elemen <span>.",
      props: [
        { name: "size", ...SIZE, description: "Ukuran spinner: 16px, 24px, atau 32px." },
        { name: "label", type: "string", default: '"Memuat"', description: "Label aksesibel yang dibacakan screen reader (role=\"status\")." },
        CLASS,
      ],
    },
  ],
  progress: [
    {
      component: "Progress",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root.",
      props: [
        { name: "value", type: "number", description: "Nilai saat ini. Kosongkan untuk mode indeterminate (animasi tanpa nilai)." },
        { name: "max", type: "number", default: "100", description: "Nilai maksimum." },
        { name: "size", ...SIZE, description: "Ketebalan bar: 4px, 8px, atau 12px." },
        { name: "variant", type: '"primary" | "success" | "warning" | "danger"', default: '"primary"', description: "Warna bar." },
        { name: "label", type: "string", description: "Label teks di atas bar; juga menjadi aria-label." },
        { name: "showValue", type: "boolean", default: "false", description: "Tampilkan persentase di sisi kanan label (tidak berlaku saat indeterminate)." },
        CLASS,
      ],
    },
  ],
  alert: [
    {
      component: "Alert",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root. variant danger/warning memakai role=\"alert\", sisanya role=\"status\".",
      props: [
        { name: "variant", type: '"info" | "success" | "warning" | "danger"', default: '"info"', description: "Gaya dan makna pesan." },
        { name: "title", type: "ReactNode", description: "Judul tebal di atas isi pesan." },
        { name: "icon", type: "ReactNode | false", description: "Ikon kustom. Isi `false` untuk menyembunyikan ikon bawaan." },
        { name: "onClose", type: "() => void", description: "Jika diisi, tampilkan tombol tutup (x) dan panggil handler ini saat diklik." },
        CHILDREN("Isi pesan."),
        CLASS,
      ],
    },
  ],
  tabs: [
    {
      component: "Tabs",
      props: [
        { name: "value", type: "string", description: "Tab aktif (terkontrol)." },
        { name: "defaultValue", type: "string", description: "Tab aktif awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: string) => void", description: "Dipanggil saat tab aktif berubah." },
        { name: "variant", type: '"underline" | "pill"', default: '"underline"', description: "Gaya tampilan daftar tab." },
        { ...CHILDREN("TabsList dan TabsContent."), required: true },
        CLASS,
      ],
    },
    {
      component: "TabsList",
      note: "Menerima children, className, dan atribut div standar. Navigasi keyboard: panah kiri/kanan, Home, End. Beri aria-label untuk label aksesibel.",
      props: [],
    },
    {
      component: "TabsTrigger",
      note: "Menerima children, className, disabled, dan atribut button standar; ref diteruskan ke elemen <button>.",
      props: [{ name: "value", type: "string", required: true, description: "Identitas unik tab; harus sama dengan value pada TabsContent." }],
    },
    {
      component: "TabsContent",
      note: "Menerima children, className, dan atribut div standar. Hanya panel tab aktif yang dirender.",
      props: [{ name: "value", type: "string", required: true, description: "Identitas tab pemilik panel ini." }],
    },
  ],
  modal: [
    {
      component: "Modal",
      note: "Dirender lewat portal ke document.body. Fokus dikunci di dalam modal (Tab / Shift+Tab), scroll halaman dikunci, dan fokus dikembalikan ke elemen pemicu saat ditutup.",
      props: [
        { name: "open", type: "boolean", required: true, description: "Tampilkan atau sembunyikan modal." },
        { name: "onClose", type: "() => void", required: true, description: "Dipanggil saat pengguna meminta menutup: Esc, klik overlay, atau tombol tutup." },
        { name: "title", type: "ReactNode", description: "Judul modal; juga menjadi label aksesibel (aria-labelledby)." },
        { name: "description", type: "ReactNode", description: "Keterangan singkat di bawah judul (aria-describedby)." },
        { name: "children", type: "ReactNode", description: "Isi modal." },
        { name: "footer", type: "ReactNode", description: "Area aksi di bagian bawah, biasanya tombol." },
        { name: "size", ...SIZE, description: "Lebar maksimum panel: 400px, 520px, atau 720px." },
        { name: "closeOnOverlayClick", type: "boolean", default: "true", description: "Tutup saat overlay diklik." },
        { name: "closeOnEsc", type: "boolean", default: "true", description: "Tutup saat tombol Esc ditekan." },
        { name: "showCloseButton", type: "boolean", default: "true", description: "Tampilkan tombol tutup (x) di pojok." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk panel modal." },
      ],
    },
  ],
  tooltip: [
    {
      component: "Tooltip",
      note: "Muncul saat hover atau fokus keyboard; Esc menutupnya. Posisi memakai CSS absolut, jadi bisa terpotong oleh container dengan overflow: hidden.",
      props: [
        { name: "content", type: "ReactNode", required: true, description: "Isi tooltip." },
        { name: "children", type: "ReactElement", required: true, description: "Elemen pemicu; sebaiknya yang bisa difokus (button, link). Menerima aria-describedby otomatis." },
        { name: "placement", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Sisi munculnya tooltip." },
        { name: "delay", type: "number", default: "150", description: "Jeda sebelum tooltip muncul (ms)." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan tooltip." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen pembungkus." },
      ],
    },
  ],
  separator: [
    {
      component: "Separator",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root.",
      props: [
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Arah garis pemisah." },
        { name: "label", type: "ReactNode", description: "Teks di tengah garis (hanya untuk horizontal)." },
        CLASS,
      ],
    },
  ],
  breadcrumb: [
    {
      component: "Breadcrumb",
      note: "Atribut <nav> native lain ikut diteruskan; ref diteruskan ke elemen <nav>. Item terakhir otomatis diberi aria-current=\"page\".",
      props: [
        { name: "items", type: "BreadcrumbItemData[]", required: true, description: "Daftar item { label, href?, onClick? } dari paling awal. Item dengan href jadi tautan, dengan onClick saja jadi tombol, tanpa keduanya jadi teks." },
        { name: "separator", type: "ReactNode", default: '"/"', description: "Pemisah antar item." },
        CLASS,
      ],
    },
  ],
  pagination: [
    {
      component: "Pagination",
      note: "Atribut <nav> native lain ikut diteruskan; ref diteruskan ke elemen <nav>.",
      props: [
        { name: "totalPages", type: "number", required: true, description: "Jumlah total halaman." },
        { name: "page", type: "number", description: "Halaman aktif, mulai dari 1 (terkontrol)." },
        { name: "defaultPage", type: "number", default: "1", description: "Halaman aktif awal (tidak terkontrol)." },
        { name: "onPageChange", type: "(page: number) => void", description: "Dipanggil saat halaman berubah." },
        { name: "siblingCount", type: "number", default: "1", description: "Jumlah halaman di kiri dan kanan halaman aktif sebelum diganti elipsis." },
        { name: "size", ...SIZE, description: "Ukuran tombol: 32px, 40px, atau 48px." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan seluruh kontrol." },
        CLASS,
      ],
    },
  ],
  slider: [
    {
      component: "Slider",
      note: "Dibangun di atas <input type=\"range\">; atribut input native lain (name, aria-*, onBlur, dst.) ikut diteruskan, ref diteruskan ke <input>. className diterapkan pada elemen root.",
      props: [
        { name: "value", type: "number", description: "Nilai saat ini (terkontrol)." },
        { name: "defaultValue", type: "number", description: "Nilai awal (tidak terkontrol); default sama dengan min." },
        { name: "onValueChange", type: "(value: number) => void", description: "Dipanggil dengan nilai angka baru saat slider digeser." },
        { name: "min", type: "number", default: "0", description: "Nilai minimum." },
        { name: "max", type: "number", default: "100", description: "Nilai maksimum." },
        { name: "step", type: "number", default: "1", description: "Kelipatan langkah." },
        { name: "label", type: "string", description: "Label teks di atas slider." },
        { name: "showValue", type: "boolean", default: "false", description: "Tampilkan nilai saat ini di samping label." },
        { name: "size", ...SIZE, description: "Ukuran track dan thumb." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan slider." },
        { name: "id", type: "string", description: "ID elemen input; otomatis dibuat jika kosong." },
        CLASS,
      ],
    },
  ],
  drawer: [
    {
      component: "Drawer",
      note: "Dirender lewat portal ke document.body. Perilaku fokus sama dengan Modal: focus trap, scroll halaman dikunci, fokus dikembalikan ke pemicu saat ditutup.",
      props: [
        { name: "open", type: "boolean", required: true, description: "Tampilkan atau sembunyikan drawer." },
        { name: "onClose", type: "() => void", required: true, description: "Dipanggil saat pengguna meminta menutup: Esc, klik overlay, atau tombol tutup." },
        { name: "side", type: '"left" | "right" | "top" | "bottom"', default: '"right"', description: "Sisi layar tempat drawer muncul." },
        { name: "title", type: "ReactNode", description: "Judul drawer; juga menjadi label aksesibel." },
        { name: "description", type: "ReactNode", description: "Keterangan singkat di bawah judul." },
        { name: "children", type: "ReactNode", description: "Isi drawer." },
        { name: "footer", type: "ReactNode", description: "Area aksi di bagian bawah." },
        { name: "size", ...SIZE, description: "Lebar (kiri/kanan) atau tinggi (atas/bawah) maksimum." },
        { name: "closeOnOverlayClick", type: "boolean", default: "true", description: "Tutup saat overlay diklik." },
        { name: "closeOnEsc", type: "boolean", default: "true", description: "Tutup saat tombol Esc ditekan." },
        { name: "showCloseButton", type: "boolean", default: "true", description: "Tampilkan tombol tutup (x) di pojok." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk panel drawer." },
      ],
    },
  ],
  popover: [
    {
      component: "Popover",
      note: "Tutup dengan klik di luar atau Esc. Posisi memakai CSS absolut, jadi bisa terpotong oleh container dengan overflow: hidden.",
      props: [
        { name: "content", type: "ReactNode", required: true, description: "Isi popover." },
        { name: "children", type: "ReactElement", required: true, description: "Elemen pemicu; klik untuk membuka / menutup. Menerima aria-haspopup dan aria-expanded otomatis." },
        { name: "open", type: "boolean", description: "Status buka (terkontrol)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Status buka awal (tidak terkontrol)." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Dipanggil saat status buka berubah." },
        { name: "placement", type: '"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end"', default: '"bottom-start"', description: "Posisi popover relatif terhadap pemicu." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen pembungkus." },
        { name: "contentClassName", type: "string", description: "Class CSS tambahan untuk panel popover." },
      ],
    },
  ],
  dropdown: [
    {
      component: "DropdownMenu",
      note: "Keyboard: ArrowDown pada pemicu membuka menu; panah atas/bawah, Home, End berpindah item; Enter memilih; panah kanan membuka submenu, panah kiri atau Esc menutupnya; Esc pada menu utama menutup dan mengembalikan fokus. Posisi memakai CSS absolut.",
      props: [
        { name: "children", type: "ReactElement", required: true, description: "Elemen pemicu menu. Menerima aria-haspopup dan aria-expanded otomatis." },
        { name: "items", type: "DropdownMenuItem[]", required: true, description: "Daftar item menu: { label, onSelect?, icon?, disabled?, danger?, separator?, children? }. Item dengan separator: true dirender sebagai garis pemisah; item dengan children membuka submenu (bertingkat)." },
        { name: "align", type: '"start" | "end"', default: '"start"', description: "Perataan menu terhadap pemicu." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk elemen pembungkus." },
      ],
    },
  ],
  toast: [
    {
      component: "ToastProvider",
      note: "Pasang sekali di root aplikasi. Toast dirender lewat portal; jeda otomatis saat di-hover.",
      props: [
        { name: "children", type: "ReactNode", description: "Aplikasi kamu." },
        { name: "position", type: '"top-right" | "top-left" | "bottom-right" | "bottom-left"', default: '"bottom-right"', description: "Posisi tumpukan toast di layar." },
        { name: "duration", type: "number", default: "4000", description: "Durasi default tiap toast (ms); 0 = tidak hilang otomatis." },
        { name: "maxToasts", type: "number", default: "5", description: "Jumlah toast maksimum sekaligus; yang tertua dibuang." },
      ],
    },
    {
      component: "useToast()",
      note: "Hook yang mengembalikan { toast, dismiss }; hanya bisa dipakai di dalam ToastProvider. toast(options) mengembalikan id, dismiss(id) menutup toast tertentu.",
      props: [
        { name: "title", type: "ReactNode", description: "Opsi toast: judul tebal." },
        { name: "description", type: "ReactNode", description: "Opsi toast: isi pesan." },
        { name: "variant", type: '"default" | "success" | "warning" | "danger"', default: '"default"', description: "Opsi toast: gaya dan makna. danger/warning memakai role=\"alert\"." },
        { name: "duration", type: "number", description: "Opsi toast: lama tampil (ms), menimpa default provider; 0 = persisten." },
      ],
    },
  ],
  combobox: [
    {
      component: "Combobox",
      note: "Mengikuti pola ARIA combobox. Mendukung pilihan tunggal, banyak pilihan (`multiple`, tampil sebagai chip), dan mode tanpa pencarian (`searchable={false}`). Keyboard: ArrowDown/Up berpindah opsi (melompati yang disabled), Home/End, Enter memilih, Backspace pada input kosong menghapus chip terakhir, Esc menutup. Daftar memakai posisi CSS absolut.",
      props: [
        { name: "options", type: "ComboboxOption[]", required: true, description: "Daftar opsi { label, value, disabled? }." },
        { name: "value", type: "string", description: "Nilai terpilih (terkontrol)." },
        { name: "defaultValue", type: "string", default: '""', description: "Nilai awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: string) => void", description: "Dipanggil dengan nilai opsi terpilih; string kosong saat pilihan dihapus." },
        { name: "label", type: "string", description: "Label teks di atas field." },
        { name: "placeholder", type: "string", default: '"Cari..."', description: "Teks petunjuk saat belum ada pilihan." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah field. Disembunyikan saat `error` terisi." },
        { name: "error", type: "string", description: "Pesan error validasi. Mengubah border menjadi merah." },
        { name: "size", ...SIZE, description: "Ukuran kontrol: 32px, 40px, atau 48px." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "required", type: "boolean", default: "false", description: "Tandai field wajib diisi (tanda bintang pada label)." },
        { name: "isClearable", type: "boolean", default: "true", description: "Tampilkan tombol hapus (x) saat ada pilihan." },
        { name: "emptyMessage", type: "string", default: '"Tidak ada hasil."', description: "Pesan saat tidak ada opsi yang cocok dengan pencarian." },
        { name: "filter", type: "(option: ComboboxOption, query: string) => boolean", description: "Fungsi penyaring kustom; default mencocokkan label tanpa membedakan huruf besar/kecil." },
        { name: "multiple", type: "boolean", default: "false", description: "Izinkan memilih banyak opsi; pilihan tampil sebagai chip. Gunakan `values` / `onValuesChange`." },
        { name: "values", type: "string[]", description: "Nilai terpilih untuk mode `multiple` (terkontrol)." },
        { name: "defaultValues", type: "string[]", default: "[]", description: "Nilai awal untuk mode `multiple` (tidak terkontrol)." },
        { name: "onValuesChange", type: "(values: string[]) => void", description: "Dipanggil dengan daftar nilai terpilih (mode `multiple`)." },
        { name: "maxSelected", type: "number", description: "Batas jumlah pilihan pada mode `multiple`; opsi lain dinonaktifkan setelah tercapai." },
        { name: "searchable", type: "boolean", default: "true", description: "Izinkan mengetik untuk menyaring opsi. Jika false, tampil sebagai select biasa." },
        { name: "closeOnSelect", type: "boolean", default: "true (single) / false (multiple)", description: "Tutup daftar setelah memilih." },
        { name: "name", type: "string", description: "Nama field untuk submit form (dikirim lewat input tersembunyi; satu per nilai pada mode multiple)." },
        { name: "aria-label", type: "string", description: "Label aksesibel saat `label` tidak ditampilkan." },
        { name: "id", type: "string", description: "ID elemen input." },
        CLASS,
      ],
    },
  ],
  contextmenu: [
    {
      component: "ContextMenu",
      note: "Area dibungkus elemen <div>; atribut <div> native lain ikut diteruskan dan ref diteruskan ke elemen itu. Menu dirender lewat portal dengan posisi tetap di sekitar kursor dan dijaga tetap di dalam layar. Keyboard: Shift+F10 atau tombol Menu membuka menu pada area yang difokus; panah, Home, End berpindah item; panah kanan/kiri membuka/menutup submenu; Esc menutup dan mengembalikan fokus.",
      props: [
        { name: "children", type: "ReactNode", required: true, description: "Area yang merespons klik kanan (atau Shift+F10 / tombol Menu pada keyboard)." },
        { name: "items", type: "DropdownMenuItem[]", required: true, description: "Daftar item menu; format sama dengan `DropdownMenu` (mendukung submenu)." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan menu klik kanan; menu bawaan browser tampil kembali." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Dipanggil saat menu dibuka atau ditutup." },
        CLASS,
      ],
    },
  ],
  alertdialog: [
    {
      component: "AlertDialog",
      note: "Dirender lewat portal dengan role=\"alertdialog\". Fokus awal di tombol batal (pilihan paling aman), focus trap aktif, scroll halaman dikunci, dan fokus dikembalikan ke pemicu saat ditutup. Esc membatalkan; klik overlay tidak menutup secara default.",
      props: [
        { name: "open", type: "boolean", required: true, description: "Tampilkan atau sembunyikan dialog." },
        { name: "onCancel", type: "() => void", required: true, description: "Dipanggil saat pengguna membatalkan (tombol batal atau Esc)." },
        { name: "onConfirm", type: "() => void | Promise<unknown>", required: true, description: "Dipanggil saat pengguna mengonfirmasi. Jika mengembalikan Promise, tombol menampilkan loading sampai selesai." },
        { name: "title", type: "ReactNode", required: true, description: "Judul dialog; juga menjadi label aksesibel." },
        { name: "description", type: "ReactNode", description: "Penjelasan tindakan dan akibatnya (dibacakan screen reader)." },
        CHILDREN("Konten tambahan di bawah deskripsi."),
        { name: "confirmLabel", type: "string", default: '"Konfirmasi"', description: "Teks tombol konfirmasi." },
        { name: "cancelLabel", type: "string", default: '"Batal"', description: "Teks tombol batal." },
        { name: "variant", type: '"default" | "danger"', default: '"default"', description: "Gaya tombol konfirmasi; \"danger\" untuk tindakan destruktif." },
        { name: "isLoading", type: "boolean", default: "false", description: "Tampilkan loading pada tombol konfirmasi dan kunci dialog." },
        { name: "closeOnOverlayClick", type: "boolean", default: "false", description: "Tutup (batalkan) saat overlay diklik. Default false agar tidak tertutup tak sengaja." },
        { name: "size", ...SIZE, default: '"sm"', description: "Lebar dialog." },
        { name: "className", type: "string", description: "Class CSS tambahan untuk panel." },
      ],
    },
  ],
  field: [
    {
      component: "Field",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root. Field menyuntikkan id, aria-describedby, aria-invalid, dan aria-required ke kontrol di dalamnya, lalu menghubungkan label (htmlFor).",
      props: [
        { name: "label", type: "ReactNode", description: "Label teks di atas kontrol." },
        { name: "description", type: "ReactNode", description: "Teks bantuan; disembunyikan saat `error` terisi." },
        { name: "error", type: "ReactNode", description: "Pesan error validasi; menandai kontrol `aria-invalid`." },
        { name: "required", type: "boolean", default: "false", description: "Tandai wajib diisi (tanda bintang pada label dan `aria-required`)." },
        { name: "htmlFor", type: "string", description: "ID kontrol; dibuat otomatis jika kosong." },
        { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Susunan label dan kontrol." },
        { name: "children", type: "ReactElement | ((control) => ReactNode)", required: true, description: "Satu kontrol (elemen) yang otomatis menerima id/aria, atau fungsi yang menerima props tersebut." },
      ],
    },
    {
      component: "Fieldset",
      note: "Mengelompokkan beberapa field dalam elemen <fieldset> dengan <legend>; atribut <fieldset> native lain ikut diteruskan.",
      props: [
        { name: "legend", type: "ReactNode", required: true, description: "Judul grup (elemen <legend>)." },
        { name: "description", type: "ReactNode", description: "Teks bantuan di bawah judul grup." },
        { name: "error", type: "ReactNode", description: "Pesan error untuk seluruh grup." },
        { name: "bordered", type: "boolean", default: "false", description: "Tampilkan bingkai di sekeliling grup." },
        CHILDREN("Field di dalam grup."),
      ],
    },
  ],
  menubar: [
    {
      component: "Menubar",
      note: "Role menubar dengan pemicu menuitem. Klik membuka menu; saat satu menu terbuka, hover pemicu lain berpindah menu. Keyboard: panah kiri/kanan berpindah menu, panah bawah/atas membuka, Esc menutup dan mengembalikan fokus. Atribut <div> native lain ikut diteruskan.",
      props: [
        { name: "menus", type: "MenubarMenu[]", required: true, description: "Daftar menu: { label, items, disabled? }. `items` berformat sama dengan `DropdownMenu` (mendukung submenu)." },
        { name: "label / items / disabled", type: "ReactNode / DropdownMenuItem[] / boolean", description: "Bentuk tiap menu: teks pemicu, daftar item, dan opsi menonaktifkan menu." },
      ],
    },
  ],
  megamenu: [
    {
      component: "MegaMenu",
      note: "Dirender sebagai <nav>; atribut <nav> native lain ikut diteruskan. Item dengan `sections` menjadi tombol disclosure (aria-expanded) yang membuka panel lebar; item tanpa `sections` menjadi tautan. Keyboard: panah kiri/kanan berpindah item, panah bawah membuka panel, Esc menutup dan mengembalikan fokus.",
      props: [
        { name: "items", type: "MegaMenuItem[]", required: true, description: "Daftar item: { label, href?, sections?, featured? }. Tiap section: { title?, links: { label, description?, icon?, href?, onClick? }[] }." },
        { name: "openOnHover", type: "boolean", default: "true", description: "Buka panel saat hover (selain klik / keyboard)." },
        { name: "sections / featured", type: "MegaMenuSection[] / ReactNode", description: "Isi panel: kolom (judul + tautan) dan konten sorotan opsional di kolom terakhir." },
      ],
    },
  ],
  colorpicker: [
    {
      component: "ColorPicker",
      note: "Panel berisi area saturasi/kecerahan (bisa dioperasikan dengan panah; Shift = langkah besar), slider hue, input hex (3 atau 6 digit), dan preset. Esc menutup panel dan mengembalikan fokus ke trigger.",
      props: [
        { name: "value", type: "string", description: "Warna terpilih, format hex `#rrggbb` (terkontrol)." },
        { name: "defaultValue", type: "string", default: '"#2563eb"', description: "Warna awal (tidak terkontrol)." },
        { name: "onChange", type: "(value: string) => void", description: "Dipanggil dengan hex `#rrggbb` setiap warna berubah." },
        { name: "label", type: "string", description: "Label teks di atas field." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah field. Disembunyikan saat `error` terisi." },
        { name: "error", type: "string", description: "Pesan error validasi." },
        { name: "size", ...SIZE, description: "Ukuran trigger." },
        { name: "presets", type: "string[]", description: "Warna pintasan di panel; kosongkan array untuk menyembunyikan." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "required", type: "boolean", default: "false", description: "Tandai field wajib diisi." },
        { name: "name", type: "string", description: "Nama field untuk submit form (input tersembunyi berisi hex)." },
        { name: "id", type: "string", description: "ID elemen trigger." },
        CLASS,
      ],
    },
  ],
  skeleton: [
    {
      component: "Skeleton",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root. Selalu aria-hidden.",
      props: [
        { name: "shape", type: '"text" | "rect" | "circle"', default: '"text"', description: "Bentuk placeholder." },
        { name: "width", type: "number | string", description: "Lebar; angka = px, atau string CSS seperti \"60%\". Untuk circle, juga dipakai sebagai tinggi jika height kosong." },
        { name: "height", type: "number | string", description: "Tinggi; default mengikuti bentuk." },
        { name: "lines", type: "number", default: "1", description: "Jumlah baris untuk shape=\"text\"; baris terakhir dibuat lebih pendek." },
        { name: "animated", type: "boolean", default: "true", description: "Aktifkan animasi shimmer (otomatis nonaktif untuk reduced motion)." },
        CLASS,
      ],
    },
  ],
  numberinput: [
    {
      component: "NumberInput",
      note: "Atribut <input> native lain (id, name, placeholder, readOnly, aria-*, dst.) ikut diteruskan; ref diteruskan ke <input>. Nilai dikoreksi (clamp & pembulatan) saat fokus hilang atau Enter. Panah atas/bawah mengubah nilai sebesar step.",
      props: [
        { name: "value", type: "number | null", description: "Nilai angka (terkontrol); null berarti kosong." },
        { name: "defaultValue", type: "number | null", default: "null", description: "Nilai awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: number | null) => void", description: "Dipanggil dengan angka baru, atau null saat dikosongkan." },
        { name: "min", type: "number", description: "Nilai minimum." },
        { name: "max", type: "number", description: "Nilai maksimum." },
        { name: "step", type: "number", default: "1", description: "Selisih tiap klik tombol atau tombol panah." },
        { name: "precision", type: "number", description: "Jumlah angka di belakang koma; default mengikuti jumlah desimal pada step." },
        { name: "label", type: "string", description: "Label teks di atas field." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah field. Disembunyikan saat `error` terisi." },
        { name: "error", type: "string", description: "Pesan error validasi. Mengubah border menjadi merah." },
        { name: "size", ...SIZE, description: "Ukuran kontrol: 32px, 40px, atau 48px." },
        { name: "showControls", type: "boolean", default: "true", description: "Tampilkan tombol − dan +." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan field." },
        { name: "required", type: "boolean", default: "false", description: "Wajib diisi; menampilkan tanda bintang pada label." },
        CLASS,
      ],
    },
  ],
  otpinput: [
    {
      component: "OTPInput",
      note: "Fokus selalu diarahkan ke kotak kosong pertama agar kode terisi berurutan. Mendukung tempel (paste) seluruh kode, Backspace, dan panah kiri/kanan.",
      props: [
        { name: "length", type: "number", default: "6", description: "Jumlah kotak." },
        { name: "value", type: "string", description: "Nilai kode (terkontrol)." },
        { name: "defaultValue", type: "string", default: '""', description: "Nilai awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: string) => void", description: "Dipanggil setiap kode berubah." },
        { name: "onComplete", type: "(value: string) => void", description: "Dipanggil sekali saat semua kotak terisi." },
        { name: "type", type: '"numeric" | "alphanumeric"', default: '"numeric"', description: "Jenis karakter yang diterima." },
        { name: "mask", type: "boolean", default: "false", description: "Sembunyikan karakter seperti password." },
        { name: "label", type: "string", description: "Label teks di atas kotak." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah kotak. Disembunyikan saat `error` terisi." },
        { name: "error", type: "string", description: "Pesan error validasi." },
        { name: "size", ...SIZE, description: "Ukuran kotak." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "autoFocus", type: "boolean", default: "false", description: "Fokus otomatis ke kotak pertama saat dimuat." },
        { name: "name", type: "string", description: "Nama field untuk submit form (dikirim lewat input tersembunyi)." },
        CLASS,
      ],
    },
  ],
  rating: [
    {
      component: "Rating",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root. Mode interaktif memakai role=\"radiogroup\"; mode readOnly memakai role=\"img\". Keyboard: panah, Home, End.",
      props: [
        { name: "value", type: "number", description: "Nilai saat ini, 0 = belum dinilai (terkontrol)." },
        { name: "defaultValue", type: "number", default: "0", description: "Nilai awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(value: number) => void", description: "Dipanggil dengan nilai baru." },
        { name: "max", type: "number", default: "5", description: "Jumlah bintang." },
        { name: "size", ...SIZE, description: "Ukuran bintang: 16px, 24px, atau 32px." },
        { name: "readOnly", type: "boolean", default: "false", description: "Hanya tampilkan nilai, tanpa interaksi." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "allowClear", type: "boolean", default: "true", description: "Klik bintang yang sama untuk mengosongkan nilai." },
        { name: "aria-label", type: "string", default: '"Penilaian"', description: "Label aksesibel untuk grup." },
        CLASS,
      ],
    },
  ],
  segmented: [
    {
      component: "SegmentedControl",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root. Memakai role=\"radiogroup\"; keyboard: panah, Home, End (segmen disabled dilewati).",
      props: [
        { name: "options", type: "SegmentedOption[]", required: true, description: "Daftar segmen { label, value, disabled?, icon? }." },
        { name: "value", type: "string", description: "Nilai terpilih (terkontrol)." },
        { name: "defaultValue", type: "string", description: "Nilai awal (tidak terkontrol); default segmen pertama yang aktif." },
        { name: "onValueChange", type: "(value: string) => void", description: "Dipanggil dengan nilai segmen baru." },
        { name: "size", ...SIZE, description: "Ukuran kontrol: 24px, 32px, atau 40px." },
        { name: "fullWidth", type: "boolean", default: "false", description: "Lebarkan kontrol memenuhi container dengan segmen sama lebar." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan semua segmen." },
        { name: "aria-label", type: "string", description: "Label aksesibel untuk grup." },
        CLASS,
      ],
    },
  ],
  taginput: [
    {
      component: "TagInput",
      note: "Enter atau koma menambah tag; Backspace pada input kosong menghapus tag terakhir; teks yang belum ditambahkan otomatis menjadi tag saat fokus hilang.",
      props: [
        { name: "value", type: "string[]", description: "Daftar tag (terkontrol)." },
        { name: "defaultValue", type: "string[]", default: "[]", description: "Daftar tag awal (tidak terkontrol)." },
        { name: "onValueChange", type: "(tags: string[]) => void", description: "Dipanggil dengan daftar tag baru." },
        { name: "label", type: "string", description: "Label teks di atas field." },
        { name: "placeholder", type: "string", default: '"Ketik lalu tekan Enter"', description: "Teks petunjuk saat belum ada tag." },
        { name: "helperText", type: "string", description: "Teks bantuan di bawah field. Disembunyikan saat `error` terisi." },
        { name: "error", type: "string", description: "Pesan error validasi." },
        { name: "size", ...SIZE, description: "Tinggi minimum kontrol." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "required", type: "boolean", default: "false", description: "Tandai field wajib diisi." },
        { name: "maxTags", type: "number", description: "Jumlah tag maksimum; input berhenti menerima tag baru setelah tercapai dan penghitung ditampilkan." },
        { name: "allowDuplicates", type: "boolean", default: "false", description: "Izinkan tag dengan teks yang sama." },
        { name: "validate", type: "(tag: string) => boolean", description: "Validasi tag sebelum ditambahkan; kembalikan false untuk menolak." },
        { name: "name", type: "string", description: "Nama field untuk submit form; dikirim sebagai satu input tersembunyi per tag." },
        { name: "id", type: "string", description: "ID elemen input teks." },
        CLASS,
      ],
    },
  ],
  fileupload: [
    {
      component: "FileUpload",
      note: "Area bisa dioperasikan dengan keyboard (Enter / Spasi). Validasi dilakukan di sisi klien; berkas yang ditolak dilaporkan lewat onReject dan ditampilkan di bawah area unggah.",
      props: [
        { name: "onFilesChange", type: "(files: File[]) => void", description: "Dipanggil dengan daftar berkas yang diterima setiap berubah." },
        { name: "onReject", type: "(rejections: FileRejection[]) => void", description: "Dipanggil dengan berkas yang ditolak { file, reason: \"type\" | \"size\" | \"count\" }." },
        { name: "accept", type: "string", description: "Tipe berkas yang diterima, format sama dengan atribut accept (mis. \"image/*,.pdf\")." },
        { name: "multiple", type: "boolean", default: "false", description: "Izinkan memilih lebih dari satu berkas." },
        { name: "maxSize", type: "number", description: "Ukuran maksimum per berkas, dalam byte." },
        { name: "maxFiles", type: "number", description: "Jumlah berkas maksimum (hanya untuk multiple)." },
        { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan interaksi." },
        { name: "label", type: "string", description: "Label teks di atas area unggah." },
        { name: "title", type: "string", default: '"Tarik berkas ke sini, atau klik untuk memilih"', description: "Teks utama di dalam area unggah." },
        { name: "description", type: "string", description: "Keterangan di dalam area unggah, mis. batas ukuran." },
        { name: "error", type: "string", description: "Pesan error validasi dari luar." },
        { name: "name", type: "string", description: "Nama field untuk submit form." },
        CLASS,
      ],
    },
  ],
  stepper: [
    {
      component: "Stepper",
      note: "Atribut <ol> native lain ikut diteruskan; ref diteruskan ke elemen <ol>. Langkah aktif memakai aria-current=\"step\".",
      props: [
        { name: "steps", type: "StepperStep[]", required: true, description: "Daftar langkah { title, description? }." },
        { name: "currentStep", type: "number", required: true, description: "Indeks langkah aktif mulai dari 0. Langkah sebelumnya dianggap selesai; isi sama dengan jumlah langkah untuk menandai semuanya selesai." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Arah susunan langkah." },
        { name: "onStepClick", type: "(index: number) => void", description: "Jika diisi, langkah yang sudah selesai bisa diklik untuk kembali." },
        CLASS,
      ],
    },
  ],
  emptystate: [
    {
      component: "EmptyState",
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root.",
      props: [
        { name: "title", type: "ReactNode", required: true, description: "Judul utama." },
        { name: "description", type: "ReactNode", description: "Penjelasan singkat." },
        { name: "icon", type: "ReactNode | false", description: "Ikon di atas judul. Isi `false` untuk menyembunyikan ikon bawaan." },
        { name: "action", type: "ReactNode", description: "Aksi utama, biasanya sebuah tombol." },
        { name: "size", ...SIZE, description: "Ukuran ikon dan kepadatan ruang." },
        CHILDREN("Konten tambahan di antara deskripsi dan aksi."),
        CLASS,
      ],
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
        { ...CHILDREN("Item <AccordionItem />."), required: true },
        CLASS,
      ],
    },
    {
      component: "AccordionItem",
      props: [
        { name: "value", type: "string", required: true, description: "Identitas unik item." },
        { name: "disabled", type: "boolean", description: "Nonaktifkan item." },
        { ...CHILDREN("<AccordionTrigger /> dan <AccordionContent />."), required: true },
        CLASS,
      ],
    },
    {
      component: "AccordionTrigger / AccordionContent",
      note: "Tidak punya prop khusus; menerima children, className, dan atribut button / div standar; ref diteruskan ke elemen root. Harus berada di dalam AccordionItem.",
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
        CLASS,
      ],
      note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root.",
    },
    {
      component: "AvatarGroup",
      props: [
        { name: "max", type: "number", description: "Jumlah avatar maksimal; sisanya diringkas menjadi “+N”." },
        { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: "Ukuran semua avatar dalam grup." },
        { ...CHILDREN("Item <Avatar />."), required: true },
        CLASS,
      ],
    },
  ],
  kbd: [
    {
      component: "Kbd",
      props: [
        { name: "size", ...SIZE, description: "Ukuran tombol keyboard." },
        CHILDREN('Teks tombol, mis. "Ctrl" atau "K".'),
        CLASS,
      ],
      note: "Atribut <kbd> native lain ikut diteruskan; ref diteruskan ke elemen <kbd>.",
    },
  ],
  chatbubble: [
    {
      component: "ChatBubble",
      props: [
        { name: "placement", type: '"start" | "end"', default: '"start"', description: "Sisi bubble: kiri (lawan bicara) atau kanan (pengguna)." },
        CHILDREN("ChatBubbleHeader, ChatBubbleMessage, ChatBubbleFooter."),
        CLASS,
      ],
    },
    {
      component: "ChatBubbleMessage",
      props: [
        { name: "variant", type: '"default" | "primary" | "secondary" | "muted"', default: '"default"', description: "Gaya latar pesan." },
        CHILDREN("Isi pesan."),
        CLASS,
      ],
    },
    {
      component: "ChatBubbleHeader / ChatBubbleFooter",
      note: "Tidak punya prop khusus; menerima children, className, dan atribut div standar.",
      props: [],
    },
  ],
};

PROPS_DOCS.link = [
  {
    component: "Link",
    note: "Atribut <a> native lain ikut diteruskan; ref diteruskan ke elemen <a>.",
    props: [
      { name: "underline", type: '"always" | "hover" | "none"', default: '"hover"', description: "Kapan garis bawah ditampilkan." },
      { name: "variant", type: '"primary" | "muted"', default: '"primary"', description: "Warna tautan." },
      { name: "external", type: "boolean", default: "false", description: 'Buka di tab baru (target="_blank" + rel aman) dan tampilkan ikon panah.' },
      CHILDREN("Teks tautan."),
      CLASS,
    ],
  },
];

PROPS_DOCS.toggle = [
  {
    component: "Toggle",
    note: "Atribut <button> native lain ikut diteruskan.",
    props: [
      { name: "pressed", type: "boolean", description: "Status tekan (terkontrol)." },
      { name: "defaultPressed", type: "boolean", default: "false", description: "Status tekan awal (tidak terkontrol)." },
      { name: "onPressedChange", type: "(pressed: boolean) => void", description: "Dipanggil saat status berubah." },
      { name: "size", ...SIZE, description: "Ukuran tombol." },
      { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Gaya visual." },
      CLASS,
    ],
  },
  {
    component: "ToggleGroup",
    props: [
      { name: "type", type: '"single" | "multiple"', default: '"single"', description: "Satu atau banyak item aktif." },
      { name: "value", type: "string[]", description: "Item aktif (terkontrol)." },
      { name: "defaultValue", type: "string[]", default: "[]", description: "Item aktif awal (tidak terkontrol)." },
      { name: "onValueChange", type: "(value: string[]) => void", description: "Dipanggil saat pilihan berubah." },
      { name: "size", ...SIZE, description: "Ukuran semua item." },
      { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Gaya semua item." },
      { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan seluruh grup." },
      { ...CHILDREN("Item <ToggleGroupItem />."), required: true },
      CLASS,
    ],
  },
  {
    component: "ToggleGroupItem",
    props: [
      { name: "value", type: "string", required: true, description: "Identitas unik item." },
      { name: "disabled", type: "boolean", description: "Nonaktifkan item." },
      CLASS,
    ],
  },
];

PROPS_DOCS.copybutton = [
  {
    component: "CopyButton",
    note: "Atribut <button> native lain ikut diteruskan.",
    props: [
      { name: "value", type: "string", required: true, description: "Teks yang disalin ke clipboard." },
      { name: "label", type: "ReactNode", description: "Label teks; kosongkan untuk tombol ikon saja." },
      { name: "copiedLabel", type: "ReactNode", default: '"Tersalin"', description: "Label saat berhasil menyalin." },
      { name: "timeout", type: "number", default: "1800", description: "Lama status tersalin (ms)." },
      { name: "size", ...SIZE, description: "Ukuran tombol." },
      { name: "onCopied", type: "(value: string) => void", description: "Dipanggil setelah berhasil menyalin." },
      CLASS,
    ],
  },
];

PROPS_DOCS.stat = [
  {
    component: "Stat",
    note: "Atribut <div> native lain ikut diteruskan; ref diteruskan ke elemen root.",
    props: [
      { name: "label", type: "ReactNode", required: true, description: "Nama metrik." },
      { name: "value", type: "ReactNode", required: true, description: "Nilai utama." },
      { name: "change", type: "ReactNode", description: 'Teks perubahan, mis. "+12,5%".' },
      { name: "trend", type: '"up" | "down" | "neutral"', default: '"neutral"', description: "Arah tren: menentukan warna dan panah pada `change`." },
      { name: "helper", type: "ReactNode", description: "Teks pelengkap di samping perubahan." },
      { name: "icon", type: "ReactNode", description: "Ikon di pojok kanan atas." },
      CLASS,
    ],
  },
];

PROPS_DOCS.timeline = [
  {
    component: "Timeline",
    note: "Atribut <ol> native lain ikut diteruskan.",
    props: [
      { name: "items", type: "TimelineItemData[]", required: true, description: "Daftar kejadian { title, description?, time?, icon?, status? }." },
      { name: "items[].status", type: '"default" | "primary" | "success" | "warning" | "danger"', default: '"default"', description: "Warna penanda kejadian." },
      CLASS,
    ],
  },
];

PROPS_DOCS.list = [
  {
    component: "List",
    note: "Atribut <ul> native lain ikut diteruskan.",
    props: [
      { name: "divided", type: "boolean", default: "true", description: "Garis pemisah antar item." },
      { name: "bordered", type: "boolean", default: "false", description: "Bingkai di sekeliling list." },
      { name: "size", ...SIZE, description: "Kepadatan padding item." },
      { ...CHILDREN("Item <ListItem />."), required: true },
      CLASS,
    ],
  },
  {
    component: "ListItem",
    note: "Atribut <li> native lain ikut diteruskan.",
    props: [
      { name: "title", type: "ReactNode", description: "Teks utama." },
      { name: "description", type: "ReactNode", description: "Teks sekunder di bawah judul." },
      { name: "leading", type: "ReactNode", description: "Elemen di kiri (avatar, ikon)." },
      { name: "trailing", type: "ReactNode", description: "Elemen di kanan (badge, tombol)." },
      { name: "interactive", type: "boolean", default: "false", description: "Bisa diklik dan difokus; Enter/Spasi memicu klik." },
      { name: "active", type: "boolean", default: "false", description: "Tandai item aktif." },
      { name: "disabled", type: "boolean", default: "false", description: "Nonaktifkan item." },
      CLASS,
    ],
  },
];

PROPS_DOCS.tree = [
  {
    component: "Tree",
    note: "Navigasi keyboard: panah atas/bawah, kiri/kanan (tutup/buka/ke induk), Home, End, Enter/Spasi.",
    props: [
      { name: "data", type: "TreeNode[]", required: true, description: "Node { id, label, icon?, disabled?, children? }." },
      { name: "expanded", type: "string[]", description: "Node terbuka (terkontrol)." },
      { name: "defaultExpanded", type: "string[]", default: "[]", description: "Node terbuka awal (tidak terkontrol)." },
      { name: "onExpandedChange", type: "(ids: string[]) => void", description: "Dipanggil saat node dibuka/ditutup." },
      { name: "selected", type: "string | null", description: "Node terpilih (terkontrol)." },
      { name: "defaultSelected", type: "string | null", default: "null", description: "Node terpilih awal." },
      { name: "onSelect", type: "(id: string, node: TreeNode) => void", description: "Dipanggil saat node dipilih." },
      CLASS,
    ],
  },
];

PROPS_DOCS.countdown = [
  {
    component: "Countdown",
    note: 'Dirender sebagai role="timer"; atribut <div> native lain ikut diteruskan.',
    props: [
      { name: "to", type: "Date | number | string", required: true, description: "Waktu target (Date, timestamp ms, atau string ISO)." },
      { name: "onComplete", type: "() => void", description: "Dipanggil sekali saat mencapai nol." },
      { name: "showDays", type: "boolean", default: "true", description: "Tampilkan segmen hari; jika false, hari dilipat ke jam." },
      { name: "labels", type: "{ days; hours; minutes; seconds }", description: "Label segmen kustom (bawaan mengikuti bahasa aktif)." },
      { name: "size", ...SIZE, description: "Ukuran segmen." },
      CLASS,
    ],
  },
];

PROPS_DOCS.carousel = [
  {
    component: "Carousel",
    note: "Setiap child menjadi satu slide. Mendukung panah keyboard kiri/kanan dan swipe sentuh; autoPlay berhenti saat hover/fokus.",
    props: [
      { ...CHILDREN("Slide; satu child = satu slide."), required: true },
      { name: "index", type: "number", description: "Slide aktif (terkontrol)." },
      { name: "defaultIndex", type: "number", default: "0", description: "Slide awal (tidak terkontrol)." },
      { name: "onIndexChange", type: "(index: number) => void", description: "Dipanggil saat slide berganti." },
      { name: "autoPlay", type: "number", default: "0", description: "Jeda putar otomatis (ms); 0 = mati." },
      { name: "loop", type: "boolean", default: "true", description: "Kembali ke awal setelah slide terakhir." },
      { name: "arrows", type: "boolean", default: "true", description: "Tampilkan tombol sebelumnya/berikutnya." },
      { name: "dots", type: "boolean", default: "true", description: "Tampilkan indikator titik." },
      CLASS,
    ],
  },
];

PROPS_DOCS.aura = [
  {
    component: "Aura",
    note: "Membungkus satu elemen dengan cincin 2px. Animasi mati jika pengguna memilih mengurangi gerakan.",
    props: [
      CHILDREN("Elemen yang ditandai."),
      { name: "variant", type: "\"orbit\" | \"pulse\" | \"static\"", default: '"orbit"', description: "Gerak cincin." },
      { name: "tone", type: "\"primary\" | \"success\" | \"warning\" | \"danger\"", default: '"primary"', description: "Warna cincin dari token tema." },
      { name: "duration", type: "number", default: "4", description: "Lama satu putaran atau denyut (detik)." },
      CLASS,
    ],
  },
];

PROPS_DOCS.diff = [
  {
    component: "Diff",
    note: "Sisi sesudah menentukan tinggi. Elemen di dalam kedua sisi tidak bisa diklik karena slider menutupinya.",
    props: [
      { name: "before", type: "ReactNode", required: true, description: "Isi sisi kiri." },
      { name: "after", type: "ReactNode", required: true, description: "Isi sisi kanan." },
      { name: "position", type: "number", description: "Posisi pembatas 0–100 (terkontrol)." },
      { name: "defaultPosition", type: "number", default: "50", description: "Posisi awal." },
      { name: "onPositionChange", type: "(position: number) => void", description: "Dipanggil saat pembatas digeser." },
      { name: "label", type: "string", description: "Nama slider untuk pembaca layar." },
      CLASS,
    ],
  },
];

PROPS_DOCS.hover3d = [
  {
    component: "Hover3DCard",
    note: "Hanya bereaksi pada mouse dan pena.",
    props: [
      CHILDREN("Isi kartu."),
      { name: "maxTilt", type: "number", default: "6", description: "Kemiringan maksimum (derajat)." },
      { name: "disabled", type: "boolean", default: "false", description: "Matikan efek miring." },
      CLASS,
    ],
  },
];

PROPS_DOCS.hovergallery = [
  {
    component: "HoverGallery",
    note: "Mouse keluar mengembalikan gambar awal; di layar sentuh pilihan dipertahankan.",
    props: [
      { name: "images", type: "{ src: string; alt: string }[]", required: true, description: "Daftar gambar." },
      { name: "index", type: "number", description: "Gambar aktif (terkontrol)." },
      { name: "defaultIndex", type: "number", default: "0", description: "Gambar awal." },
      { name: "onIndexChange", type: "(index: number) => void", description: "Dipanggil saat gambar berganti." },
      { name: "aspectRatio", type: "number", default: "4 / 3", description: "Rasio lebar:tinggi bingkai." },
      CLASS,
    ],
  },
];

PROPS_DOCS.command = [
  {
    component: "CommandPalette",
    note: "Dirender lewat portal dengan focus trap. Pencarian tidak sensitif huruf besar dan aksen; navigasi dengan ↑ ↓ Home End, Enter untuk memilih, Esc untuk menutup.",
    props: [
      { name: "open", type: "boolean", required: true, description: "Tampilkan atau sembunyikan palet." },
      { name: "onOpenChange", type: "(open: boolean) => void", required: true, description: "Dipanggil saat palet diminta buka/tutup (hotkey, Esc, klik overlay, pilih item)." },
      { name: "items", type: "CommandItem[]", required: true, description: "Daftar perintah { id, label, description?, icon?, shortcut?, keywords?, group?, disabled?, onSelect? }." },
      { name: "placeholder", type: "string", default: '"Ketik perintah atau cari…"', description: "Placeholder kolom pencarian." },
      { name: "emptyText", type: "string", default: '"Tidak ada hasil."', description: "Teks saat tidak ada yang cocok." },
      { name: "hotkey", type: "string | false", default: '"k"', description: "Tombol pintasan global bersama Ctrl/Cmd; false untuk mematikan." },
      { name: "closeOnSelect", type: "boolean", default: "true", description: "Tutup palet setelah item dipilih." },
      CLASS,
    ],
  },
];

PROPS_DOCS.navbar = [
  {
    component: "Navbar",
    note: "Di bawah 720px tautan dilipat ke tombol menu. Atribut <header> native lain ikut diteruskan.",
    props: [
      { name: "brand", type: "ReactNode", description: "Logo atau nama produk di kiri." },
      { name: "actions", type: "ReactNode", description: "Area aksi di kanan." },
      { name: "sticky", type: "boolean", default: "false", description: "Tempel di atas saat scroll." },
      { name: "bordered", type: "boolean", default: "true", description: "Garis di bawah navbar." },
      CHILDREN("Tautan <NavbarLink />."),
      CLASS,
    ],
  },
  {
    component: "NavbarLink",
    note: "Atribut <a> native lain ikut diteruskan.",
    props: [{ name: "active", type: "boolean", default: "false", description: 'Tandai halaman aktif (aria-current="page").' }, CLASS],
  },
];

PROPS_DOCS.sidebar = [
  {
    component: "Sidebar",
    note: "Pada mode collapsed, item hanya menampilkan ikon dan memakai teks sebagai title/aria-label (jika children berupa string).",
    props: [
      { name: "collapsed", type: "boolean", default: "false", description: "Mode ringkas (ikon saja)." },
      { name: "header", type: "ReactNode", description: "Bagian atas, mis. logo." },
      { name: "footer", type: "ReactNode", description: "Bagian bawah, mis. profil." },
      { name: "width", type: "number", default: "248", description: "Lebar saat terbuka (px)." },
      CHILDREN("<SidebarSection /> atau <SidebarItem />."),
      CLASS,
    ],
  },
  {
    component: "SidebarSection",
    props: [{ name: "title", type: "string", description: "Judul grup; berubah menjadi garis pada mode ringkas." }, CHILDREN("Item grup."), CLASS],
  },
  {
    component: "SidebarItem",
    note: "Atribut <a> native lain ikut diteruskan.",
    props: [
      { name: "icon", type: "ReactNode", description: "Ikon di kiri." },
      { name: "badge", type: "ReactNode", description: "Penanda di kanan (disembunyikan saat ringkas)." },
      { name: "active", type: "boolean", default: "false", description: 'Tandai item aktif (aria-current="page").' },
      CLASS,
    ],
  },
];

// Halaman accordion & collapse berbagi dokumentasi yang sama.
PROPS_DOCS.collapse = PROPS_DOCS.accordion;
