export type Locale = "id" | "en" | "ja";

export const LOCALES: readonly Locale[] = ["id", "en", "ja"];
export const DEFAULT_LOCALE: Locale = "id";

export interface Messages {
  // Umum
  close: string;
  remove: string;
  cancel: string;
  confirm: string;
  apply: string;
  select: string;
  now: string;
  reset: string;
  search: string;
  noResults: string;
  clearInput: string;
  clearSelection: string;
  removeFilter: string;
  loading: string;
  copy: string;
  copied: string;
  previous: string;
  next: string;
  increase: string;
  decrease: string;
  // Navigasi / landmark
  commandPalette: string;
  commandPlaceholder: string;
  mainNavigation: string;
  openMenu: string;
  closeMenu: string;
  steps: string;
  breadcrumb: string;
  pagination: string;
  sidebar: string;
  previousPage: string;
  nextPage: string;
  characterOf: (index: number, total: number) => string;
  nOfM: (n: number, total: number) => string;
  goToSlide: (n: number) => string;
  comparisonSlider: string;
  gallery: string;
  pageN: (n: number) => string;
  removeItem: (name: string) => string;
  statusLabel: (status: string) => string;
  rating: string;
  expandRow: string;
  collapseRow: string;
  resizeColumn: string;
  pickColor: string;
  hue: string;
  colorArea: string;
  hexCode: string;
  rowsSelected: (count: number) => string;
  notifications: string;
  closeNotification: string;
  // Countdown
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  // Tanggal & waktu
  monthNames: readonly string[];
  monthShort: readonly string[];
  weekdays: readonly string[];
  previousMonth: string;
  nextMonth: string;
  today: string;
  tomorrow: string;
  plus7Days: string;
  plus30Days: string;
  plus24Hours: string;
  last7Days: string;
  last30Days: string;
  last90Days: string;
  thisMonth: string;
  datePlaceholder: string;
  clearDate: string;
  timePlaceholder: string;
  clearTime: string;
  dateTimePlaceholder: string;
  clearDateTime: string;
  startPlaceholder: string;
  endPlaceholder: string;
  clearRange: string;
  selection: string;
  notSet: string;
  currentTime: string;
  hour: string;
  minute: string;
  todayAt: (time: string) => string;
  tomorrowAt: (time: string) => string;
  /** "Januari 2025" / "January 2025" / "2025年1月" */
  formatMonthYear: (month: number, year: number) => string;
  /** "5 Jan 2025" / "Jan 5, 2025" / "2025年1月5日" */
  formatDate: (day: number, month: number, year: number) => string;
  /** Tanggal dengan nama bulan lengkap: "5 Januari 2025" */
  formatDateLong: (day: number, month: number, year: number) => string;
  // Table
  tableEmpty: string;
  searchPlaceholder: string;
  searchInTable: string;
  selectAllRows: string;
  selectRow: string;
  rowsPerPage: string;
  rows: string;
  of: string;
  // FileUpload
  fileUploadTitle: string;
  rejectType: string;
  rejectSize: (size: string) => string;
  rejectMax: (max: number) => string;
  // TagInput & Textarea
  tagPlaceholder: string;
  tagCount: (count: number, max: number) => string;
  chars: string;
}

const id: Messages = {
  close: "Tutup",
  remove: "Hapus",
  cancel: "Batal",
  confirm: "Konfirmasi",
  apply: "Terapkan",
  select: "Pilih",
  now: "Sekarang",
  reset: "Reset",
  search: "Cari...",
  noResults: "Tidak ada hasil.",
  clearInput: "Hapus isi",
  clearSelection: "Hapus pilihan",
  removeFilter: "Hapus filter",
  loading: "Memuat",
  copy: "Salin",
  copied: "Tersalin",
  previous: "Sebelumnya",
  next: "Berikutnya",
  increase: "Tambah",
  decrease: "Kurangi",
  commandPalette: "Palet perintah",
  commandPlaceholder: "Ketik perintah atau cari…",
  mainNavigation: "Navigasi utama",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
  steps: "Langkah",
  characterOf: (i, n) => `Karakter ${i} dari ${n}`,
  nOfM: (n, t) => `${n} dari ${t}`,
  goToSlide: (n) => `Ke slide ${n}`,
  comparisonSlider: "Geser untuk membandingkan",
  gallery: "Galeri gambar",
  pageN: (n) => `Halaman ${n}`,
  removeItem: (name) => `Hapus ${name}`,
  statusLabel: (st) => `Status: ${st}`,
  rating: "Penilaian",
  expandRow: "Buka detail baris",
  collapseRow: "Tutup detail baris",
  resizeColumn: "Ubah lebar kolom",
  pickColor: "Pilih warna",
  hue: "Rona",
  colorArea: "Area warna",
  hexCode: "Kode hex",
  rowsSelected: (n) => `${n} baris dipilih`,
  notifications: "Notifikasi",
  closeNotification: "Tutup notifikasi",
  breadcrumb: "Breadcrumb",
  pagination: "Pagination",
  sidebar: "Sidebar",
  previousPage: "Halaman sebelumnya",
  nextPage: "Halaman berikutnya",
  days: "Hari",
  hours: "Jam",
  minutes: "Menit",
  seconds: "Detik",
  monthNames: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
  monthShort: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"],
  weekdays: ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
  previousMonth: "Bulan sebelumnya",
  nextMonth: "Bulan berikutnya",
  today: "Hari ini",
  tomorrow: "Besok",
  plus7Days: "+7 Hari",
  plus30Days: "+30 Hari",
  plus24Hours: "+24 Jam",
  last7Days: "7 Hari Terakhir",
  last30Days: "30 Hari Terakhir",
  last90Days: "90 Hari",
  thisMonth: "Bulan Ini",
  datePlaceholder: "Pilih tanggal...",
  clearDate: "Hapus tanggal",
  timePlaceholder: "Pilih waktu...",
  clearTime: "Hapus waktu",
  dateTimePlaceholder: "Pilih tanggal & waktu...",
  clearDateTime: "Hapus tanggal & waktu",
  startPlaceholder: "Mulai",
  endPlaceholder: "Selesai",
  clearRange: "Hapus rentang",
  selection: "Pilihan:",
  notSet: "Belum ditentukan",
  currentTime: "Waktu Saat Ini",
  hour: "Jam",
  minute: "Menit",
  todayAt: (t) => `Hari ini ${t}`,
  tomorrowAt: (t) => `Besok ${t}`,
  formatMonthYear: (m, y) => `${id.monthNames[m]} ${y}`,
  formatDate: (d, m, y) => `${d} ${id.monthShort[m]} ${y}`,
  formatDateLong: (d, m, y) => `${d} ${id.monthNames[m]} ${y}`,
  tableEmpty: "Tidak ada data.",
  searchPlaceholder: "Cari...",
  searchInTable: "Cari di tabel",
  selectAllRows: "Pilih semua baris",
  selectRow: "Pilih baris",
  rowsPerPage: "Baris per halaman",
  rows: "Baris",
  of: "dari",
  fileUploadTitle: "Tarik berkas ke sini, atau klik untuk memilih",
  rejectType: "tipe tidak didukung",
  rejectSize: (s) => `melebihi ${s}`,
  rejectMax: (n) => `maksimum ${n} berkas`,
  tagPlaceholder: "Ketik lalu tekan Enter",
  tagCount: (c, m) => `${c}/${m} tag`,
  chars: "karakter",
};

const en: Messages = {
  close: "Close",
  remove: "Remove",
  cancel: "Cancel",
  confirm: "Confirm",
  apply: "Apply",
  select: "Select",
  now: "Now",
  reset: "Reset",
  search: "Search...",
  noResults: "No results.",
  clearInput: "Clear input",
  clearSelection: "Clear selection",
  removeFilter: "Remove filter",
  loading: "Loading",
  copy: "Copy",
  copied: "Copied",
  previous: "Previous",
  next: "Next",
  increase: "Increase",
  decrease: "Decrease",
  commandPalette: "Command palette",
  commandPlaceholder: "Type a command or search…",
  mainNavigation: "Main navigation",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  steps: "Steps",
  characterOf: (i, n) => `Character ${i} of ${n}`,
  nOfM: (n, t) => `${n} of ${t}`,
  goToSlide: (n) => `Go to slide ${n}`,
  comparisonSlider: "Drag to compare",
  gallery: "Image gallery",
  pageN: (n) => `Page ${n}`,
  removeItem: (name) => `Remove ${name}`,
  statusLabel: (st) => `Status: ${st}`,
  rating: "Rating",
  expandRow: "Expand row",
  collapseRow: "Collapse row",
  resizeColumn: "Resize column",
  pickColor: "Pick a color",
  hue: "Hue",
  colorArea: "Color area",
  hexCode: "Hex code",
  rowsSelected: (n) => `${n} ${n === 1 ? "row" : "rows"} selected`,
  notifications: "Notifications",
  closeNotification: "Dismiss notification",
  breadcrumb: "Breadcrumb",
  pagination: "Pagination",
  sidebar: "Sidebar",
  previousPage: "Previous page",
  nextPage: "Next page",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  monthShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  previousMonth: "Previous month",
  nextMonth: "Next month",
  today: "Today",
  tomorrow: "Tomorrow",
  plus7Days: "+7 days",
  plus30Days: "+30 days",
  plus24Hours: "+24 hours",
  last7Days: "Last 7 days",
  last30Days: "Last 30 days",
  last90Days: "90 days",
  thisMonth: "This month",
  datePlaceholder: "Select date...",
  clearDate: "Clear date",
  timePlaceholder: "Select time...",
  clearTime: "Clear time",
  dateTimePlaceholder: "Select date & time...",
  clearDateTime: "Clear date & time",
  startPlaceholder: "Start",
  endPlaceholder: "End",
  clearRange: "Clear range",
  selection: "Selection:",
  notSet: "Not set",
  currentTime: "Current time",
  hour: "Hour",
  minute: "Minute",
  todayAt: (t) => `Today ${t}`,
  tomorrowAt: (t) => `Tomorrow ${t}`,
  formatMonthYear: (m, y) => `${en.monthNames[m]} ${y}`,
  formatDate: (d, m, y) => `${en.monthShort[m]} ${d}, ${y}`,
  formatDateLong: (d, m, y) => `${en.monthNames[m]} ${d}, ${y}`,
  tableEmpty: "No data.",
  searchPlaceholder: "Search...",
  searchInTable: "Search table",
  selectAllRows: "Select all rows",
  selectRow: "Select row",
  rowsPerPage: "Rows per page",
  rows: "Rows",
  of: "of",
  fileUploadTitle: "Drag files here, or click to select",
  rejectType: "unsupported type",
  rejectSize: (s) => `exceeds ${s}`,
  rejectMax: (n) => `maximum ${n} files`,
  tagPlaceholder: "Type and press Enter",
  tagCount: (c, m) => `${c}/${m} tags`,
  chars: "chars",
};

const ja: Messages = {
  close: "閉じる",
  remove: "削除",
  cancel: "キャンセル",
  confirm: "確認",
  apply: "適用",
  select: "選択",
  now: "現在",
  reset: "リセット",
  search: "検索...",
  noResults: "結果がありません。",
  clearInput: "入力をクリア",
  clearSelection: "選択を解除",
  removeFilter: "フィルターを削除",
  loading: "読み込み中",
  copy: "コピー",
  copied: "コピーしました",
  previous: "前へ",
  next: "次へ",
  increase: "増やす",
  decrease: "減らす",
  commandPalette: "コマンドパレット",
  commandPlaceholder: "コマンドを入力または検索…",
  mainNavigation: "メインナビゲーション",
  openMenu: "メニューを開く",
  closeMenu: "メニューを閉じる",
  steps: "ステップ",
  characterOf: (i, n) => `${n}文字中${i}文字目`,
  nOfM: (n, t) => `${t}件中${n}件目`,
  goToSlide: (n) => `スライド ${n} へ移動`,
  comparisonSlider: "ドラッグして比較",
  gallery: "画像ギャラリー",
  pageN: (n) => `${n} ページ`,
  removeItem: (name) => `${name} を削除`,
  statusLabel: (st) => `ステータス: ${st}`,
  rating: "評価",
  expandRow: "行の詳細を開く",
  collapseRow: "行の詳細を閉じる",
  resizeColumn: "列の幅を変更",
  pickColor: "色を選択",
  hue: "色相",
  colorArea: "カラーエリア",
  hexCode: "16進コード",
  rowsSelected: (n) => `${n} 行を選択中`,
  notifications: "通知",
  closeNotification: "通知を閉じる",
  breadcrumb: "パンくずリスト",
  pagination: "ページネーション",
  sidebar: "サイドバー",
  previousPage: "前のページ",
  nextPage: "次のページ",
  days: "日",
  hours: "時間",
  minutes: "分",
  seconds: "秒",
  monthNames: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  monthShort: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  weekdays: ["日", "月", "火", "水", "木", "金", "土"],
  previousMonth: "前の月",
  nextMonth: "次の月",
  today: "今日",
  tomorrow: "明日",
  plus7Days: "+7日",
  plus30Days: "+30日",
  plus24Hours: "+24時間",
  last7Days: "過去7日間",
  last30Days: "過去30日間",
  last90Days: "90日間",
  thisMonth: "今月",
  datePlaceholder: "日付を選択...",
  clearDate: "日付をクリア",
  timePlaceholder: "時刻を選択...",
  clearTime: "時刻をクリア",
  dateTimePlaceholder: "日時を選択...",
  clearDateTime: "日時をクリア",
  startPlaceholder: "開始",
  endPlaceholder: "終了",
  clearRange: "期間をクリア",
  selection: "選択:",
  notSet: "未設定",
  currentTime: "現在の時刻",
  hour: "時",
  minute: "分",
  todayAt: (t) => `今日 ${t}`,
  tomorrowAt: (t) => `明日 ${t}`,
  formatMonthYear: (m, y) => `${y}年${m + 1}月`,
  formatDate: (d, m, y) => `${y}年${m + 1}月${d}日`,
  formatDateLong: (d, m, y) => `${y}年${m + 1}月${d}日`,
  tableEmpty: "データがありません。",
  searchPlaceholder: "検索...",
  searchInTable: "テーブル内を検索",
  selectAllRows: "すべての行を選択",
  selectRow: "行を選択",
  rowsPerPage: "1ページあたりの行数",
  rows: "行数",
  of: "/",
  fileUploadTitle: "ここにファイルをドラッグするか、クリックして選択",
  rejectType: "未対応の形式",
  rejectSize: (s) => `${s}を超えています`,
  rejectMax: (n) => `最大${n}ファイル`,
  tagPlaceholder: "入力して Enter を押す",
  tagCount: (c, m) => `${c}/${m} タグ`,
  chars: "文字",
};

export const MESSAGES: Record<Locale, Messages> = { id, en, ja };
