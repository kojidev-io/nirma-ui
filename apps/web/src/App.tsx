import { AlignJustify, AppWindow, BellRing, Box, Calendar as CalendarIcon, CalendarClock, CalendarDays, CalendarRange, ChevronLeft, ChevronRight, ChevronsDownUp, ChevronsUpDown, CircleDot, CircleUser, ClipboardList, Clock, Columns2, Command, Copy, Diff, Ellipsis, FoldVertical, FolderTree, Funnel, GalleryHorizontal, Gauge, GitCommitVertical, Hash, Images, Inbox, Info, KeyRound, Keyboard, LayoutGrid, LayoutPanelTop, LayoutTemplate, Link, List, ListChecks, ListOrdered, LoaderCircle, Menu, MessageCircle, MessageSquareMore, Minus, Moon, MousePointerClick, OctagonAlert, Package, Palette, PanelLeft, PanelRight, PanelTop, Pipette, Route, Rows3, Ruler, Search, Shapes, SlidersHorizontal, Smile, Sparkles, Square, SquareCheck, SquareChevronDown, SquareMenu, Star, Sun, Table as TableIcon, Tag, Tags, TextAlignStart, TextCursorInput, Timer, ToggleLeft, ToggleRight, TrendingUp, TriangleAlert, Type, Upload, type LucideIcon } from "lucide-react";
import { lazy, Suspense, useState, useEffect, useMemo } from "react";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Avatar,
  AvatarGroup,
  Kbd,
  ChatBubble,
  ChatBubbleHeader,
  ChatBubbleMessage,
  ChatBubbleFooter,
  Input,
  Textarea,
  Select,
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  FilterChip,
  Calendar,
  DatePicker,
  DateRangePicker,
  TimePicker,
  DateTimePicker,
  Table,
  Combobox,
  createColumnHelper,
} from "@pradnyakuswara/ui";
import {
  AlertPage,
  ModalPage,
  ProgressPage,
  SpinnerPage,
  TabsPage,
  TooltipPage,
} from "./pages/ExtraPages";
import {
  BreadcrumbPage,
  ComboboxPage,
  DrawerPage,
  DropdownMenuPage,
  PaginationPage,
  PopoverPage,
  SeparatorPage,
  SkeletonPage,
  SliderPage,
  ToastPage,
} from "./pages/MorePages";
import {
  EmptyStatePage,
  FileUploadPage,
  NumberInputPage,
  OTPInputPage,
  RatingPage,
  SegmentedControlPage,
  StepperPage,
  TagInputPage,
} from "./pages/InputPages";
import { CommandPage, NavbarPage, SidebarPage } from "./pages/NavPages";
import { AlertDialogPage, ColorPickerPage, ContextMenuPage, FieldPage, MegaMenuPage, MenubarPage } from "./pages/AdvancedPages";
import {
  CarouselPage,
  CopyButtonPage,
  CountdownPage,
  LinkPage,
  ListPage,
  StatPage,
  TimelinePage,
  TogglePage,
  TreePage,
} from "./pages/NewPages";
import { ColorsPage, ShapePage, SpacingPage, TypographyPage } from "./pages/TokenPages";
const IconsPage = lazy(() => import("./pages/IconsPage"));
import { CodeEditor } from "./components/CodeEditor";
import { useT, useLocaleState, LOCALES, LOCALE_LABEL, type Locale, type TFunction } from "./i18n";
import { PropsTable } from "./components/PropsTable";
import { FormDemo } from "./components/FormDemo";

interface DemoUser {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "active" | "pending" | "suspended";
  joined: string;
}

const DEMO_USERS: DemoUser[] = [
  ["Aditya Pratama", "aditya@contoh.id", "Admin", "active", "2024-01-12"],
  ["Bunga Lestari", "bunga@contoh.id", "Editor", "active", "2024-02-03"],
  ["Cahyo Nugroho", "cahyo@contoh.id", "Viewer", "pending", "2024-02-19"],
  ["Dewi Anggraini", "dewi@contoh.id", "Editor", "active", "2024-03-08"],
  ["Eko Saputra", "eko@contoh.id", "Viewer", "suspended", "2024-03-21"],
  ["Fitri Handayani", "fitri@contoh.id", "Admin", "active", "2024-04-02"],
  ["Gilang Ramadhan", "gilang@contoh.id", "Viewer", "active", "2024-04-17"],
  ["Hana Safitri", "hana@contoh.id", "Editor", "pending", "2024-05-05"],
  ["Indra Wijaya", "indra@contoh.id", "Viewer", "active", "2024-05-28"],
  ["Juwita Rahma", "juwita@contoh.id", "Editor", "active", "2024-06-14"],
  ["Kevin Mahendra", "kevin@contoh.id", "Viewer", "suspended", "2024-07-01"],
  ["Larasati Putri", "laras@contoh.id", "Admin", "active", "2024-07-19"],
  ["Mario Setiawan", "mario@contoh.id", "Viewer", "pending", "2024-08-09"],
  ["Nadia Kusuma", "nadia@contoh.id", "Editor", "active", "2024-08-30"],
  ["Oka Wirawan", "oka@contoh.id", "Viewer", "active", "2024-09-15"],
  ["Putu Sudarma", "putu@contoh.id", "Editor", "active", "2024-10-04"],
].map(([name, email, role, status, joined], i) => ({
  id: i + 1,
  name,
  email,
  role,
  status,
  joined,
})) as DemoUser[];

const BIG_USERS: DemoUser[] = Array.from({ length: 500 }, (_, i) => {
  const base = DEMO_USERS[i % DEMO_USERS.length];
  return { ...base, id: i + 1, name: `${base.name} ${Math.floor(i / DEMO_USERS.length) + 1}` };
});

const userCol = createColumnHelper<DemoUser>();
const STATUS_VARIANT = { active: "success", pending: "warning", suspended: "danger" } as const;
const makeDemoColumns = (t: TFunction) => [
  userCol.accessor("name", {
    header: t("Nama"),
    cell: (info) => (
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
        <Avatar name={info.getValue()} size="xs" />
        {info.getValue()}
      </span>
    ),
  }),
  userCol.accessor("email", { header: t("Email") }),
  userCol.accessor("role", { header: t("Peran") }),
  userCol.accessor("status", {
    header: t("Status"),
    cell: (info) => (
      <Badge variant={STATUS_VARIANT[info.getValue()]} size="sm" dot>
        {t(info.getValue())}
      </Badge>
    ),
  }),
  userCol.accessor("joined", { header: t("Bergabung") }),
];

type NavTab =
  | "installation"
  | "tokens-colors"
  | "tokens-type"
  | "tokens-space"
  | "tokens-shape"
  | "icons"
  // Form & Inputs
  | "input"
  | "textarea"
  | "select"
  | "switch"
  | "checkbox"
  | "radio"
  | "form"
  // Filter & Date / Time
  | "filterchip"
  | "datepicker"
  | "timepicker"
  | "datetimepicker"
  | "daterangepicker"
  | "calendar"
  // General & Layout
  | "button"
  | "badge"
  | "card"
  // Data Display & Feedback
  | "avatar"
  | "chatbubble"
  | "kbd"
  | "table"
  | "spinner"
  | "progress"
  | "alert"
  | "tabs"
  | "modal"
  | "tooltip"
  | "breadcrumb"
  | "pagination"
  | "drawer"
  | "popover"
  | "dropdown"
  | "toast"
  | "slider"
  | "separator"
  | "combobox"
  | "skeleton"
  | "numberinput"
  | "otpinput"
  | "rating"
  | "segmented"
  | "taginput"
  | "fileupload"
  | "stepper"
  | "emptystate"
  | "accordion"
  | "collapse"
  | "link"
  | "toggle"
  | "copybutton"
  | "stat"
  | "timeline"
  | "tree"
  | "command"
  | "contextmenu"
  | "alertdialog"
  | "menubar"
  | "megamenu"
  | "field"
  | "colorpicker"
  | "navbar"
  | "sidebar"
  // Roadmap
  | "aura"
  | "carousel"
  | "countdown"
  | "diff"
  | "hover3d"
  | "hovergallery"
  | "list";

type Theme = "dark" | "light";
type FontTheme = "host" | "system";

interface ComponentCategory {
  category: string;
  items: { id: NavTab; name: string; status: "ready" | "soon" }[];
}

const NAV_ICONS: Record<NavTab, LucideIcon> = {
  "installation": Package,
  "tokens-colors": Palette,
  "tokens-type": Type,
  "tokens-space": Ruler,
  "tokens-shape": Shapes,
  "icons": Smile,
  "input": TextCursorInput,
  "textarea": TextAlignStart,
  "select": ChevronsUpDown,
  "switch": ToggleRight,
  "checkbox": SquareCheck,
  "radio": CircleDot,
  "combobox": ListChecks,
  "colorpicker": Pipette,
  "field": Rows3,
  "form": ClipboardList,
  "numberinput": Hash,
  "otpinput": KeyRound,
  "taginput": Tags,
  "fileupload": Upload,
  "segmented": Columns2,
  "rating": Star,
  "slider": SlidersHorizontal,
  "filterchip": Funnel,
  "datepicker": CalendarDays,
  "daterangepicker": CalendarRange,
  "calendar": CalendarIcon,
  "timepicker": Clock,
  "datetimepicker": CalendarClock,
  "countdown": Timer,
  "button": MousePointerClick,
  "badge": Tag,
  "card": LayoutPanelTop,
  "separator": Minus,
  "link": Link,
  "copybutton": Copy,
  "toggle": ToggleLeft,
  "table": TableIcon,
  "emptystate": Inbox,
  "spinner": LoaderCircle,
  "skeleton": LayoutTemplate,
  "progress": Gauge,
  "alert": TriangleAlert,
  "toast": BellRing,
  "avatar": CircleUser,
  "chatbubble": MessageCircle,
  "kbd": Keyboard,
  "accordion": ChevronsDownUp,
  "collapse": FoldVertical,
  "stat": TrendingUp,
  "timeline": GitCommitVertical,
  "list": List,
  "tree": FolderTree,
  "carousel": GalleryHorizontal,
  "tabs": PanelTop,
  "stepper": ListOrdered,
  "breadcrumb": Route,
  "pagination": Ellipsis,
  "dropdown": SquareChevronDown,
  "modal": AppWindow,
  "drawer": PanelRight,
  "popover": MessageSquareMore,
  "tooltip": Info,
  "navbar": Menu,
  "sidebar": PanelLeft,
  "command": Command,
  "contextmenu": SquareMenu,
  "alertdialog": OctagonAlert,
  "menubar": AlignJustify,
  "megamenu": LayoutGrid,
  "aura": Sparkles,
  "diff": Diff,
  "hover3d": Box,
  "hovergallery": Images,
};

function NavIcon({ id }: { id: NavTab }) {
  const Icon = NAV_ICONS[id] ?? Square;
  return <Icon size={14} strokeWidth={1.75} aria-hidden="true" />;
}

export default function App() {
  const t = useT();
  const { locale, setLocale } = useLocaleState();
  const demoColumns = useMemo(() => makeDemoColumns(t), [t]);
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem("theme") as Theme) || "light";
  });
  const [fontTheme, setFontTheme] = useState<FontTheme>(() => {
    return (localStorage.getItem("font_theme") === "system" ? "system" : "host") as FontTheme;
  });
  const [activeTab, setActiveTab] = useState<NavTab>("button");
  const [searchQuery, setSearchQuery] = useState("");
  const isNarrow = () => window.matchMedia("(max-width: 820px)").matches;
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    // Layar sempit: sidebar menjadi drawer dan tertutup saat pertama dibuka.
    if (isNarrow()) return true;
    return localStorage.getItem("sidebar_collapsed") === "true";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font", fontTheme);
    localStorage.setItem("font_theme", fontTheme);
  }, [fontTheme]);

  useEffect(() => {
    if (!isNarrow()) localStorage.setItem("sidebar_collapsed", String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  // Di layar sempit, tutup drawer setelah memilih halaman.
  useEffect(() => {
    if (isNarrow()) setIsSidebarCollapsed(true);
  }, [activeTab]);

  // Keyboard shortcut Ctrl+B or Cmd+B to toggle sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // ================= STATE FOR PLAYGROUNDS =================
  // Button
  const [btnVariant, setBtnVariant] = useState<"primary" | "secondary" | "outline" | "ghost" | "danger">("primary");
  const [btnSize, setBtnSize] = useState<"sm" | "md" | "lg">("md");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnText, setBtnText] = useState("Button");

  // Table
  const [tblSize, setTblSize] = useState<"sm" | "md" | "lg">("md");
  const [tblStriped, setTblStriped] = useState(false);
  const [tblHoverable, setTblHoverable] = useState(true);
  const [tblBordered, setTblBordered] = useState(false);
  const [tblSelectable, setTblSelectable] = useState(true);
  const [tblSearchable, setTblSearchable] = useState(true);
  const [tblPagination, setTblPagination] = useState(true);
  const [tblSticky, setTblSticky] = useState(false);
  const [tblResizable, setTblResizable] = useState(false);
  const [tblStickyCol, setTblStickyCol] = useState(false);
  const [tblExpand, setTblExpand] = useState(false);
  const [tblVirtual, setTblVirtual] = useState(false);
  const [tblLoading, setTblLoading] = useState(false);
  const [tblEmpty, setTblEmpty] = useState(false);
  const [tblSelected, setTblSelected] = useState<DemoUser[]>([]);

  // Badge
  const [badgeVariant, setBadgeVariant] = useState<"default" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline">("primary");
  const [badgeSize, setBadgeSize] = useState<"sm" | "md" | "lg">("md");
  const [badgeDot, setBadgeDot] = useState(true);
  const [badgePing, setBadgePing] = useState(false);
  const [badgeText, setBadgeText] = useState("Feature Ready");

  // Card
  const [cardVariant, setCardVariant] = useState<"default" | "outline" | "ghost">("default");
  const [cardHoverable, setCardHoverable] = useState(true);

  // Avatar
  const [avatarSize, setAvatarSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("md");
  const [avatarShape, setAvatarShape] = useState<"circle" | "rounded" | "square">("circle");
  const [avatarStatus, setAvatarStatus] = useState<"online" | "busy" | "away" | "offline">("online");

  // Input
  const [inputVal, setInputVal] = useState("pradnya@example.com");
  const [inputVariant, setInputVariant] = useState<"default" | "filled" | "flushed">("default");
  const [inputSize, setInputSize] = useState<"sm" | "md" | "lg">("md");
  const [inputHasError, setInputHasError] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);

  // Textarea
  const [textareaVal, setTextareaVal] = useState("Design system dibangun dengan modularitas tinggi, token brand yang konsisten, dan tanpa lock-in dependensi berat.");
  const [textareaSize, setTextareaSize] = useState<"sm" | "md" | "lg">("md");
  const [textareaShowCount, setTextareaShowCount] = useState(true);

  // Select
  const [selectVal, setSelectVal] = useState("id");
  const [selectSize, setSelectSize] = useState<"sm" | "md" | "lg">("md");
  const [selectHasError, setSelectHasError] = useState(false);

  // Switch
  const [switch1, setSwitch1] = useState(true);
  const [switch2, setSwitch2] = useState(false);
  const [switchSize, setSwitchSize] = useState<"sm" | "md" | "lg">("md");

  // Checkbox
  const [cb1, setCb1] = useState(true);
  const [cb2, setCb2] = useState(false);
  const [cbIndet, setCbIndet] = useState(true);
  const [cbSize, setCbSize] = useState<"sm" | "md" | "lg">("md");

  // Radio
  const [radioPlan, setRadioPlan] = useState("pro");
  const [radioVariant, setRadioVariant] = useState<"default" | "card">("card");
  const [radioOrientation, setRadioOrientation] = useState<"vertical" | "horizontal">("horizontal");

  // FilterChip
  const [activeFilters, setActiveFilters] = useState<string[]>(["design", "typescript"]);
  const toggleFilter = (tag: string) => {
    setActiveFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // DatePicker
  const [dateVal, setDateVal] = useState("2026-10-07");
  const [dateSize, setDateSize] = useState<"sm" | "md" | "lg">("md");
  const [dateShowPresets, setDateShowPresets] = useState(true);

  // DateRangePicker
  const [dateRange, setDateRange] = useState({
    startDate: "2026-10-01",
    endDate: "2026-10-07",
  });

  // TimePicker
  const [timeVal, setTimeVal] = useState("14:30");
  const [timeSize, setTimeSize] = useState<"sm" | "md" | "lg">("md");

  // DateTimePicker
  const [dateTimeVal, setDateTimeVal] = useState("2026-10-07 14:30");
  const [dateTimeSize, setDateTimeSize] = useState<"sm" | "md" | "lg">("md");

  // Calendar
  const [calendarVal, setCalendarVal] = useState("2026-10-07");

  // Demo props tambahan
  const [btnFullWidth, setBtnFullWidth] = useState(false);
  const [badgeIcon, setBadgeIcon] = useState(false);
  const [badgeRemovable, setBadgeRemovable] = useState(false);
  const [badgeRemoved, setBadgeRemoved] = useState(false);
  const [textareaAutoResize, setTextareaAutoResize] = useState(false);
  const [textareaResize, setTextareaResize] = useState<"none" | "vertical" | "horizontal" | "both">("vertical");
  const [switchLabelLeft, setSwitchLabelLeft] = useState(false);
  const [accCollapsible, setAccCollapsible] = useState(true);
  const [dateTimeUse12, setDateTimeUse12] = useState(false);
  const [timeUse12, setTimeUse12] = useState(false);
  const [timeStep, setTimeStep] = useState(1);
  const [limitMonth, setLimitMonth] = useState(false);
  const [dateClearable, setDateClearable] = useState(true);
  const [dateCustomFormat, setDateCustomFormat] = useState(false);
  const [calMode, setCalMode] = useState<"single" | "range">("single");
  const [calRange, setCalRange] = useState({ startDate: "2026-10-05", endDate: "2026-10-12" });
  const minDateLimit = limitMonth ? "2026-10-01" : undefined;
  const maxDateLimit = limitMonth ? "2026-10-31" : undefined;
  const longDate = (d: string) =>
    d ? new Date(d + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "";
  const [weekStartMonday, setWeekStartMonday] = useState(false);
  const [disableWeekend, setDisableWeekend] = useState(false);
  const firstDayOfWeek: 0 | 1 = weekStartMonday ? 1 : 0;
  const isWeekend = (d: string) => {
    const day = new Date(d + "T00:00:00").getDay();
    return day === 0 || day === 6;
  };

  // ================= CATALOG DEFINITIONS =================
  const categories: ComponentCategory[] = [
    {
      category: t("Forms & Inputs"),
      items: [
        { id: "input", name: "Input", status: "ready" },
        { id: "textarea", name: "Textarea", status: "ready" },
        { id: "select", name: "Select", status: "ready" },
        { id: "switch", name: "Switch / Toggle", status: "ready" },
        { id: "checkbox", name: "Checkbox", status: "ready" },
        { id: "radio", name: "Radio Button", status: "ready" },
        { id: "combobox", name: "Combobox", status: "ready" },
        { id: "colorpicker", name: "Color Picker", status: "ready" },
        { id: "field", name: "Field", status: "ready" },
        { id: "numberinput", name: "Number Input", status: "ready" },
        { id: "otpinput", name: "OTP Input", status: "ready" },
        { id: "taginput", name: "Tag Input", status: "ready" },
        { id: "fileupload", name: "File Upload", status: "ready" },
        { id: "segmented", name: "Segmented Control", status: "ready" },
        { id: "rating", name: "Rating", status: "ready" },
        { id: "slider", name: "Slider", status: "ready" },
        { id: "form", name: "Form (Demo)", status: "ready" },
      ],
    },
    {
      category: t("Filter & Date / Time"),
      items: [
        { id: "filterchip", name: "Filter Chips", status: "ready" },
        { id: "datepicker", name: "Date Picker", status: "ready" },
        { id: "timepicker", name: "Time Picker", status: "ready" },
        { id: "datetimepicker", name: "DateTime Picker", status: "ready" },
        { id: "daterangepicker", name: "Date Range", status: "ready" },
        { id: "calendar", name: "Calendar", status: "ready" },
      ],
    },
    {
      category: t("Actions & Layout"),
      items: [
        { id: "button", name: "Button", status: "ready" },
        { id: "badge", name: "Badge", status: "ready" },
        { id: "card", name: "Card", status: "ready" },
        { id: "separator", name: "Separator", status: "ready" },
        { id: "link", name: "Link", status: "ready" },
        { id: "copybutton", name: "Copy Button", status: "ready" },
        { id: "toggle", name: "Toggle", status: "ready" },
      ],
    },
    {
      category: t("Data Display & Feedback"),
      items: [
        { id: "table", name: "Table", status: "ready" },
        { id: "emptystate", name: "Empty State", status: "ready" },
        { id: "spinner", name: "Spinner", status: "ready" },
        { id: "skeleton", name: "Skeleton", status: "ready" },
        { id: "progress", name: "Progress", status: "ready" },
        { id: "alert", name: "Alert", status: "ready" },
        { id: "toast", name: "Toast", status: "ready" },
        { id: "avatar", name: "Avatar", status: "ready" },
        { id: "chatbubble", name: "Chat bubble", status: "ready" },
        { id: "kbd", name: "Kbd", status: "ready" },
        { id: "accordion", name: "Accordion", status: "ready" },
        { id: "collapse", name: "Collapse", status: "ready" },
        { id: "stat", name: "Stat", status: "ready" },
        { id: "timeline", name: "Timeline", status: "ready" },
        { id: "list", name: "List", status: "ready" },
        { id: "tree", name: "Tree", status: "ready" },
        { id: "carousel", name: "Carousel", status: "ready" },
        { id: "countdown", name: "Countdown", status: "ready" },
      ],
    },
    {
      category: t("Navigation & Overlay"),
      items: [
        { id: "tabs", name: "Tabs", status: "ready" },
        { id: "stepper", name: "Stepper", status: "ready" },
        { id: "breadcrumb", name: "Breadcrumb", status: "ready" },
        { id: "pagination", name: "Pagination", status: "ready" },
        { id: "dropdown", name: "Dropdown Menu", status: "ready" },
        { id: "modal", name: "Modal", status: "ready" },
        { id: "drawer", name: "Drawer", status: "ready" },
        { id: "popover", name: "Popover", status: "ready" },
        { id: "tooltip", name: "Tooltip", status: "ready" },
        { id: "navbar", name: "Navbar", status: "ready" },
        { id: "sidebar", name: "Sidebar", status: "ready" },
        { id: "command", name: "Command Palette", status: "ready" },
        { id: "contextmenu", name: "Context Menu", status: "ready" },
        { id: "alertdialog", name: "Alert Dialog", status: "ready" },
        { id: "menubar", name: "Menubar", status: "ready" },
        { id: "megamenu", name: "Mega Menu", status: "ready" },
      ],
    },
    {
      category: t("Roadmap"),
      items: [
        { id: "aura", name: "Aura", status: "soon" },
        { id: "diff", name: "Diff", status: "soon" },
        { id: "hover3d", name: "Hover 3D card", status: "soon" },
        { id: "hovergallery", name: "Hover Gallery", status: "soon" },
      ],
    },
  ];

  // Flat list for searches & fallback lookup
  const allItems = categories.flatMap((cat) => cat.items);

  return (
    <div className="app-layout">
      {/* Sidebar with Collapsible Rail State */}
      <aside className={`sidebar ${isSidebarCollapsed ? "collapsed" : ""}`}>
        <div className="sidebar-brand">
          {!isSidebarCollapsed ? (
            <>
              <div className="sidebar-brand-info">
                <span
                  className="brand-mini-logo"
                  onClick={() => setIsSidebarCollapsed(false)}
                  title="@/ui"
                >
                  PK
                </span>
                <span className="brand-title">@/ui</span>
                <span className="version-pill">v{__UI_VERSION__}</span>
              </div>
              <button
                className="sidebar-toggle-btn"
                onClick={() => setIsSidebarCollapsed(true)}
                title={t("Collapse sidebar (Ctrl+B)")}
                aria-label={t("Collapse sidebar")}
              >
                <ChevronLeft size={13} strokeWidth={2.5} />
              </button>
            </>
          ) : (
            <>
              <span
                className="brand-mini-logo"
                onClick={() => setIsSidebarCollapsed(false)}
                title={t("Expand sidebar (@/ui)")}
              >
                PK
              </span>
              <button
                className="sidebar-toggle-btn"
                onClick={() => setIsSidebarCollapsed(false)}
                title={t("Expand sidebar (Ctrl+B)")}
                aria-label={t("Expand sidebar")}
              >
                <ChevronRight size={13} strokeWidth={2.5} />
              </button>
            </>
          )}
        </div>

        {/* Search Box */}
        <div className="search-box">
          {!isSidebarCollapsed ? (
            <input
              type="text"
              className="search-input"
              placeholder={t("Search component...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          ) : (
            <button
              className="search-icon-btn"
              onClick={() => setIsSidebarCollapsed(false)}
              title={t("Search components")}
              aria-label={t("Search components")}
            >
              <Search size={14} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Navigation Group: Docs */}
        <div className="nav-group">
          <div className="nav-group-title">{t("Documentation")}</div>
          <ul className="nav-list">
            <li>
              <button
                className={`nav-item-btn ${activeTab === "installation" ? "active" : ""}`}
                onClick={() => setActiveTab("installation")}
                title={isSidebarCollapsed ? t("Getting Started") : undefined}
              >
                <span className="nav-icon">
                  <NavIcon id="installation" />
                </span>
                <span className="nav-label">{t("Getting Started")}</span>
              </button>
            </li>
            {(
              [
                ["tokens-colors", t("Colors")],
                ["tokens-type", t("Typography")],
                ["tokens-space", t("Spacing & layout")],
                ["tokens-shape", t("Radius & elevation")],
                ["icons", t("Icons")],
              ] as const
            ).map(([id, label]) => (
              <li key={id}>
                <button
                  className={`nav-item-btn ${activeTab === id ? "active" : ""}`}
                  onClick={() => setActiveTab(id)}
                  title={isSidebarCollapsed ? label : undefined}
                >
                  <span className="nav-icon">
                    <NavIcon id={id} />
                  </span>
                  <span className="nav-label">{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Dynamic Category Navigation */}
        {categories.map((catGroup) => {
          const visibleItems = catGroup.items.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
          );
          if (visibleItems.length === 0) return null;

          return (
            <div className="nav-group" key={catGroup.category}>
              <div className="nav-group-title">{catGroup.category}</div>
              <ul className="nav-list">
                {visibleItems.map((item) => (
                  <li key={item.id}>
                    <button
                      className={`nav-item-btn ${activeTab === item.id ? "active" : ""}`}
                      onClick={() => setActiveTab(item.id)}
                      title={
                        isSidebarCollapsed
                          ? `${item.name}${item.status === "soon" ? " (Coming Soon)" : ""}`
                          : undefined
                      }
                    >
                      <span className="nav-icon">
                        <NavIcon id={item.id} />
                      </span>
                      <span className="nav-label">{item.name}</span>
                      {item.status === "soon" && <span className="pill-status pill-soon">{t("Soon")}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        {/* Theme Switcher */}
        <div className="sidebar-footer">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={isSidebarCollapsed ? (theme === "dark" ? t("Switch to Light Mode") : t("Switch to Night Mode")) : undefined}
          >
            <span style={{ display: "inline-flex", alignItems: "center" }}>
              {theme === "dark" ? (
                <Moon size={14} strokeWidth={2} />
              ) : (
                <Sun size={14} strokeWidth={2} />
              )}
            </span>
            <span>{theme === "dark" ? t("Night Mode") : t("Light Mode")}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      {!isSidebarCollapsed && (
        <div className="sidebar-scrim" onClick={() => setIsSidebarCollapsed(true)} aria-hidden="true" />
      )}
      <main className={`main-content ${isSidebarCollapsed ? "expanded-canvas" : ""}`}>
        {/* Top Control Bar with quick collapse toggle */}
        <div className="top-nav-bar">
          <div className="top-bar-left">
            <button
              className="top-sidebar-toggle"
              onClick={() => setIsSidebarCollapsed((prev) => !prev)}
              title={t(isSidebarCollapsed ? "Expand sidebar (Ctrl+B)" : "Collapse sidebar (Ctrl+B)")}
            >
              <PanelLeft size={13} strokeWidth={2} />
              <span>{isSidebarCollapsed ? t("Show Sidebar") : t("Collapse")}</span>
            </button>
          </div>

          <div className="top-bar-right">
            <div className="theme-segment" role="group" aria-label={t("Pilih mode tampilan")}>
              <button type="button" className={theme === "light" ? "active" : ""} aria-pressed={theme === "light"} onClick={() => setTheme("light")}>
                <Sun size={16} strokeWidth={1.75} />
                {t("Light")}</button>
              <button type="button" className={theme === "dark" ? "active" : ""} aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
                <Moon size={16} strokeWidth={1.75} />
                {t("Night")}</button>
            </div>
            <div className="top-select">
              <Combobox
                size="sm"
                searchable={false}
                isClearable={false}
                aria-label={t("Select language")}
                value={locale}
                onValueChange={(v) => setLocale(v as Locale)}
                options={LOCALES.map((l) => ({ value: l, label: LOCALE_LABEL[l].native }))}
              />
            </div>
            <div className="top-select top-select-font">
              <Combobox
                size="sm"
                searchable={false}
                isClearable={false}
                aria-label={t("Pilih Font Tipografi")}
                value={fontTheme}
                onValueChange={(v) => setFontTheme(v as FontTheme)}
                options={[
                  { value: "host", label: "Host Grotesk + IBM Plex Mono" },
                  { value: "system", label: "System UI" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* ================= FORM DEMO ================= */}
        {activeTab === "form" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Form")}</div>
            <header className="page-header">
              <h1 className="page-title">Form</h1>
              <p className="page-desc">
                {t("Contoh form lengkap yang menggabungkan Input, Select, RadioGroup, Textarea, Switch, dan Checkbox. Bandingkan mode controlled (state di React) dengan uncontrolled (defaultValue dan FormData).")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Form Playground")}</h2>
              <FormDemo />
            </div>
          </div>
        )}

        {activeTab === "tokens-colors" && <ColorsPage />}
        {activeTab === "tokens-type" && <TypographyPage />}
        {activeTab === "tokens-space" && <SpacingPage />}
        {activeTab === "tokens-shape" && <ShapePage />}
        {activeTab === "icons" && (
          <Suspense fallback={<p className="token-note">{t("Memuat ikon...")}</p>}>
            <IconsPage />
          </Suspense>
        )}

        {/* ================= DOCS ================= */}
        {activeTab === "installation" && (
          <div>
            <div className="breadcrumb">{t("Docs / Getting Started")}</div>
            <header className="page-header">
              <h1 className="page-title">{t("Installation")}</h1>
              <p className="page-desc">
                {t("Clean, accessible, and production-grade React components for modern web apps.")}</p>
            </header>

            <div className="guide-card">
              <div className="guide-step">
                <span className="step-num">1</span>
                <span>{t("Install Package")}</span>
              </div>
              <CodeEditor
                code={`pnpm add @pradnyakuswara/ui\n# atau\nnpm install @pradnyakuswara/ui`}
                language="bash"
                filename="terminal.sh"
                breadcrumb="terminal > install package"
              />
            </div>

            <div className="guide-card">
              <div className="guide-step">
                <span className="step-num">2</span>
                <span>{t("Import CSS & Components")}</span>
              </div>
              <CodeEditor
                code={`import "@pradnyakuswara/ui/styles.css";
import { Button, Input, Select, DatePicker } from "@pradnyakuswara/ui";

export default function App() {
  return (
    <div>
      <Input label="Email" placeholder="you@domain.com" />
      <DatePicker label="Due Date" />
      <Button variant="primary">Submit</Button>
    </div>
  );
}`}
                language="tsx"
                filename="App.tsx"
                breadcrumb="src > App.tsx > QuickStart"
              />
            </div>
          </div>
        )}

        {/* ================= INPUT ================= */}
        {activeTab === "input" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Input")}</div>
            <header className="page-header">
              <h1 className="page-title">Input</h1>
              <p className="page-desc">
                {t("Field input teks terintegrasi dengan dukungan ikon prefix/suffix, tombol clear otomatis, validasi error, dan varian styling.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Variant:")}</label>
                    <select
                      className="select-control"
                      value={inputVariant}
                      onChange={(e) => setInputVariant(e.target.value as any)}
                    >
                      <option value="default">default</option>
                      <option value="filled">filled</option>
                      <option value="flushed">flushed</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={inputSize}
                      onChange={(e) => setInputSize(e.target.value as any)}
                    >
                      <option value="sm">sm (32px)</option>
                      <option value="md">md (40px)</option>
                      <option value="lg">lg (48px)</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={inputHasError}
                      onChange={(e) => setInputHasError(e.target.checked)}
                    />
                    {t("Error State")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={inputDisabled}
                      onChange={(e) => setInputDisabled(e.target.checked)}
                    />
                    {t("Disabled")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <Input
                      label={t("Alamat Email")}
                      placeholder={t("Masukkan email Anda...")}
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      variant={inputVariant}
                      size={inputSize}
                      disabled={inputDisabled}
                      isClearable
                      onClear={() => setInputVal("")}
                      error={inputHasError ? t("Format email tidak valid atau sudah terdaftar.") : undefined}
                      helperText={!inputHasError ? t("Kami tidak akan pernah membagikan email Anda kepada pihak ketiga.") : undefined}
                      leftIcon={
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      }
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<Input
  label="Alamat Email"
  placeholder="Masukkan email Anda..."
  value="${inputVal}"
  variant="${inputVariant}"
  size="${inputSize}"${inputDisabled ? " disabled" : ""}${inputHasError ? ' error="Format email tidak valid"' : ' helperText="Email rahasia"'}
  leftIcon={<MailIcon />}
  isClearable
  required
/>`}
                  language="tsx"
                  filename="InputDemo.tsx"
                  breadcrumb="src > components > Input.tsx > <Input>"
                />
              </div>
            </div>

            <PropsTable tab="input" />
          </div>
        )}

        {/* ================= TEXTAREA ================= */}
        {activeTab === "textarea" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Textarea")}</div>
            <header className="page-header">
              <h1 className="page-title">Textarea</h1>
              <p className="page-desc">
                {t("Area input teks multi-baris responsif dengan penghitung batas karakter dan penyesuaian tinggi.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={textareaSize}
                      onChange={(e) => setTextareaSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={textareaShowCount}
                      onChange={(e) => setTextareaShowCount(e.target.checked)}
                    />
                    {t("Show Character Count")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={textareaAutoResize}
                      onChange={(e) => setTextareaAutoResize(e.target.checked)}
                    />
                    autoResize
                  </label>

                  <div className="tool-group">
                    <label>resize:</label>
                    <select
                      className="select-control"
                      value={textareaResize}
                      disabled={textareaAutoResize}
                      onChange={(e) => setTextareaResize(e.target.value as typeof textareaResize)}
                    >
                      <option value="none">none</option>
                      <option value="vertical">vertical</option>
                      <option value="horizontal">horizontal</option>
                      <option value="both">both</option>
                    </select>
                  </div>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <Textarea
                      label={t("Deskripsi Proyek")}
                      placeholder={t("Tuliskan gambaran ringkas mengenai arsitektur sistem Anda...")}
                      value={textareaVal}
                      onChange={(e) => setTextareaVal(e.target.value)}
                      size={textareaSize}
                      showCount={textareaShowCount}
                      autoResize={textareaAutoResize}
                      resize={textareaResize}
                      maxLength={180}
                      rows={4}
                      helperText={t("Gunakan teks yang padat dan informatif.")}
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<Textarea
  label="Deskripsi Proyek"
  placeholder="Tuliskan gambaran ringkas..."
  value="${textareaVal.slice(0, 50)}..."
  size="${textareaSize}"
  rows={4}
  maxLength={180}
  showCount
  ${textareaAutoResize ? "autoResize" : `resize="${textareaResize}"`}
  required
/>`}
                  language="tsx"
                  filename="TextareaDemo.tsx"
                  breadcrumb="src > components > Textarea.tsx > <Textarea>"
                />
              </div>
            </div>

            <PropsTable tab="textarea" />
          </div>
        )}

        {/* ================= SELECT ================= */}
        {activeTab === "select" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Select")}</div>
            <header className="page-header">
              <h1 className="page-title">Select</h1>
              <p className="page-desc">
                {t("Pilihan dropdown bersih dengan chevron rotasi yang terkalibrasi presisi dan dukungan native/custom option.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={selectSize}
                      onChange={(e) => setSelectSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectHasError}
                      onChange={(e) => setSelectHasError(e.target.checked)}
                    />
                    {t("Error State")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <Select
                      label={t("Negara Asal Server")}
                      value={selectVal}
                      onChange={(e) => setSelectVal(e.target.value)}
                      size={selectSize}
                      error={selectHasError ? t("Pilihan wilayah server wajib ditentukan.") : undefined}
                      helperText={!selectHasError ? t("Data center terdekat akan dipilih untuk meminimalkan latensi.") : undefined}
                      options={[
                        { label: t("🇮🇩 Indonesia (Jakarta - ap-southeast-3)"), value: "id" },
                        { label: t("🇸🇬 Singapore (ap-southeast-1)"), value: "sg" },
                        { label: t("🇯🇵 Japan (Tokyo - ap-northeast-1)"), value: "jp" },
                        { label: t("🇺🇸 United States (Oregon - us-west-2)"), value: "us" },
                      ]}
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<Select
  label="Negara Asal Server"
  value="${selectVal}"
  size="${selectSize}"
  options={[
    { label: "Indonesia (Jakarta)", value: "id" },
    { label: "Singapore", value: "sg" },
    { label: "Japan (Tokyo)", value: "jp" },
  ]}
  required
/>`}
                  language="tsx"
                  filename="SelectDemo.tsx"
                  breadcrumb="src > components > Select.tsx > <Select>"
                />
              </div>
            </div>

            <PropsTable tab="select" />
          </div>
        )}

        {/* ================= SWITCH ================= */}
        {activeTab === "switch" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Switch")}</div>
            <header className="page-header">
              <h1 className="page-title">Switch / Toggle</h1>
              <p className="page-desc">
                {t("Saklar toggle taktil dengan animasi pergeseran pegas yang mulus untuk mengatur preferensi pengguna.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={switchSize}
                      onChange={(e) => setSwitchSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={switchLabelLeft}
                      onChange={(e) => setSwitchLabelLeft(e.target.checked)}
                    />
                    labelPosition="left"
                  </label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack" style={{ gap: "1.5rem" }}>
                    <Switch
                      label={t("Autentikasi Dua Faktor (2FA)")}
                      description={t("Tambahkan lapisan proteksi login menggunakan kode OTP aplikasi autentikator.")}
                      checked={switch1}
                      onChange={setSwitch1}
                      size={switchSize}
                      labelPosition={switchLabelLeft ? "left" : "right"}
                    />

                    <Switch
                      label={t("Mode Pemeliharaan Otomatis")}
                      description={t("Jalankan pencadangan snapshot basis data mingguan setiap hari Minggu dini hari.")}
                      checked={switch2}
                      onChange={setSwitch2}
                      size={switchSize}
                      labelPosition={switchLabelLeft ? "left" : "right"}
                    />

                    <Switch
                      label={t("Akses Superuser (Terkunci)")}
                      description={t("Pengaturan ini dikelola secara terpusat oleh administrator organisasi.")}
                      checked={false}
                      disabled
                      size={switchSize}
                      labelPosition={switchLabelLeft ? "left" : "right"}
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<Switch
  label="Autentikasi Dua Faktor (2FA)"
  description="Tambahkan lapisan proteksi login OTP."
  checked={${switch1}}
  onChange={setSwitch1}
  size="${switchSize}"
/>`}
                  language="tsx"
                  filename="SwitchDemo.tsx"
                  breadcrumb="src > components > Switch.tsx > <Switch>"
                />
              </div>
            </div>

            <PropsTable tab="switch" />
          </div>
        )}

        {/* ================= CHECKBOX ================= */}
        {activeTab === "checkbox" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Checkbox")}</div>
            <header className="page-header">
              <h1 className="page-title">Checkbox</h1>
              <p className="page-desc">
                {t("Kotak centang elegan dengan status checked, unchecked, dan indeterminate untuk pemilihan item tunggal atau massal.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={cbSize}
                      onChange={(e) => setCbSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={cbIndet}
                      onChange={(e) => setCbIndet(e.target.checked)}
                    />
                    {t("Parent Indeterminate")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack" style={{ gap: "1.25rem" }}>
                    <Checkbox
                      label={t("Pilih Semua Komponen Sistem")}
                      description={t("Pembaruan otomatis akan disinkronkan ke seluruh repositori.")}
                      checked={cb1 && cb2}
                      indeterminate={cbIndet}
                      size={cbSize}
                      onChange={() => {
                        setCbIndet(false);
                        const next = !(cb1 && cb2);
                        setCb1(next);
                        setCb2(next);
                      }}
                    />

                    <div style={{ paddingLeft: "1.75rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                      <Checkbox
                        label={t("Modul Autentikasi & Session")}
                        checked={cb1}
                        size={cbSize}
                        onChange={(e) => {
                          setCbIndet(false);
                          setCb1(e.target.checked);
                        }}
                      />
                      <Checkbox
                        label={t("Telemetry & Analytics Pipeline")}
                        checked={cb2}
                        size={cbSize}
                        onChange={(e) => {
                          setCbIndet(false);
                          setCb2(e.target.checked);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <CodeEditor
                  code={`<Checkbox
  label="Pilih Semua Komponen"
  checked={${cb1 && cb2}}
  indeterminate={${cbIndet}}
  size="${cbSize}"
  onChange={handleSelectAll}
/>`}
                  language="tsx"
                  filename="CheckboxDemo.tsx"
                  breadcrumb="src > components > Checkbox.tsx > <Checkbox>"
                />
              </div>
            </div>

            <PropsTable tab="checkbox" />
          </div>
        )}

        {/* ================= RADIO ================= */}
        {activeTab === "radio" && (
          <div>
            <div className="breadcrumb">{t("Components / Forms & Inputs / Radio")}</div>
            <header className="page-header">
              <h1 className="page-title">Radio & RadioGroup</h1>
              <p className="page-desc">
                {t("Komponen pemilihan opsi tunggal yang saling eksklusif dengan varian tombol standar dan kartu pilihan interaktif.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Variant:")}</label>
                    <select
                      className="select-control"
                      value={radioVariant}
                      onChange={(e) => setRadioVariant(e.target.value as any)}
                    >
                      <option value="card">{t("card (Kartu Interaktif)")}</option>
                      <option value="default">{t("default (Standar)")}</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Orientation:")}</label>
                    <select
                      className="select-control"
                      value={radioOrientation}
                      onChange={(e) => setRadioOrientation(e.target.value as any)}
                    >
                      <option value="horizontal">horizontal</option>
                      <option value="vertical">vertical</option>
                    </select>
                  </div>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div style={{ width: "100%", maxWidth: "560px" }}>
                    <RadioGroup
                      name="subscription"
                      value={radioPlan}
                      onChange={setRadioPlan}
                      variant={radioVariant}
                      orientation={radioOrientation}
                    >
                      <Radio
                        value="starter"
                        label={t("Starter Plan")}
                        description={t("Rp 0 / bln • Cocok untuk eksplorasi dan prototipe lokal.")}
                      />
                      <Radio
                        value="pro"
                        label={t("Professional Cluster")}
                        description={t("Rp 149.000 / bln • Akses penuh ke seluruh komponen & prioritas update.")}
                      />
                      <Radio
                        value="enterprise"
                        label={t("Enterprise Grade")}
                        description={t("Kustom • SLA 99.99% dengan dukungan teknis dedicated 24/7.")}
                      />
                    </RadioGroup>
                  </div>
                </div>

                <CodeEditor
                  code={`<RadioGroup
  name="subscription"
  value="${radioPlan}"
  onChange={setRadioPlan}
  variant="${radioVariant}"
  orientation="${radioOrientation}"
>
  <Radio value="starter" label="Starter Plan" description="Gratis" />
  <Radio value="pro" label="Professional Cluster" description="Rp 149.000/bln" />
  <Radio value="enterprise" label="Enterprise Grade" description="Dedicated support" />
</RadioGroup>`}
                  language="tsx"
                  filename="RadioDemo.tsx"
                  breadcrumb="src > components > Radio.tsx > <RadioGroup>"
                />
              </div>
            </div>

            <PropsTable tab="radio" />
          </div>
        )}

        {/* ================= FILTER CHIP ================= */}
        {activeTab === "filterchip" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / FilterChip")}</div>
            <header className="page-header">
              <h1 className="page-title">Filter Chips</h1>
              <p className="page-desc">
                {t("Pill interaktif untuk menyaring katalog data dengan dukungan counter item, badge status, dan tombol hapus instan.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Multi-Select Filtering")}</h2>
              <div className="preview-box">
                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="demo-chips-wrap">
                    <FilterChip
                      label={t("Semua Status")}
                      active={activeFilters.length === 0}
                      onClick={() => setActiveFilters([])}
                    />
                    <FilterChip
                      label={t("Design Tokens")}
                      count={24}
                      active={activeFilters.includes("design")}
                      onClick={() => toggleFilter("design")}
                      onClear={() => toggleFilter("design")}
                    />
                    <FilterChip
                      label="TypeScript"
                      count={42}
                      active={activeFilters.includes("typescript")}
                      onClick={() => toggleFilter("typescript")}
                      onClear={() => toggleFilter("typescript")}
                    />
                    <FilterChip
                      label={t("Production Ready")}
                      count={16}
                      active={activeFilters.includes("ready")}
                      onClick={() => toggleFilter("ready")}
                      onClear={() => toggleFilter("ready")}
                    />
                    <FilterChip
                      label={t("React 19 Verified")}
                      active={activeFilters.includes("r19")}
                      onClick={() => toggleFilter("r19")}
                      onClear={() => toggleFilter("r19")}
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<div className="filter-bar">
  <FilterChip
    label="Design Tokens"
    count={24}
    active={${activeFilters.includes("design")}}
    onClick={() => toggleFilter("design")}
    onClear={() => removeFilter("design")}
  />
  <FilterChip
    label="TypeScript"
    count={42}
    active={${activeFilters.includes("typescript")}}
    onClick={() => toggleFilter("typescript")}
  />
</div>`}
                  language="tsx"
                  filename="FilterChipDemo.tsx"
                  breadcrumb="src > components > FilterChip.tsx > <FilterChip>"
                />
              </div>
            </div>

            <PropsTable tab="filterchip" />
          </div>
        )}

        {/* ================= DATE PICKER ================= */}
        {activeTab === "datepicker" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / DatePicker")}</div>
            <header className="page-header">
              <h1 className="page-title">Date Picker</h1>
              <p className="page-desc">
                {t("Input penanggalan modern dengan custom popup kalender tanpa popup default browser, navigasi cepat bulan & tahun, dan tombol pintasan tanggal.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={dateSize}
                      onChange={(e) => setDateSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={dateShowPresets}
                      onChange={(e) => setDateShowPresets(e.target.checked)}
                    />
                    {t("Show Quick Presets")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={weekStartMonday}
                      onChange={(e) => setWeekStartMonday(e.target.checked)}
                    />
                    firstDayOfWeek = 1
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={disableWeekend}
                      onChange={(e) => setDisableWeekend(e.target.checked)}
                    />
                    {t("isDateDisabled: akhir pekan")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={limitMonth}
                      onChange={(e) => setLimitMonth(e.target.checked)}
                    />
                    {t("minDate / maxDate: Okt 2026")}</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={dateClearable}
                      onChange={(e) => setDateClearable(e.target.checked)}
                    />
                    isClearable
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={dateCustomFormat}
                      onChange={(e) => setDateCustomFormat(e.target.checked)}
                    />
                    {t("formatDisplay: tanggal panjang")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <DatePicker
                      label={t("Tanggal Peluncuran Fitur")}
                      value={dateVal}
                      onChange={setDateVal}
                      size={dateSize}
                      showPresets={dateShowPresets}
                      firstDayOfWeek={firstDayOfWeek}
                      isDateDisabled={disableWeekend ? isWeekend : undefined}
                      minDate={minDateLimit}
                      maxDate={maxDateLimit}
                      isClearable={dateClearable}
                      formatDisplay={dateCustomFormat ? longDate : undefined}
                      helperText={t("Klik input untuk membuka kalender kustom.")}
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<DatePicker
  label="Tanggal Peluncuran Fitur"
  value="${dateVal}"
  onChange={setDateVal}
  size="${dateSize}"
  showPresets={${dateShowPresets}}
  ${limitMonth ? 'minDate="2026-10-01"\n  maxDate="2026-10-31"\n  ' : ""}${dateClearable ? "" : "isClearable={false}\n  "}${dateCustomFormat ? "formatDisplay={(d) => longDate(d)}\n  " : ""}  required
/>`}
                  language="tsx"
                  filename="DatePickerDemo.tsx"
                  breadcrumb="src > components > DatePicker.tsx > <DatePicker>"
                />
              </div>
            </div>

            <PropsTable tab="datepicker" />
          </div>
        )}

        {/* ================= TIME PICKER ================= */}
        {activeTab === "timepicker" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / TimePicker")}</div>
            <header className="page-header">
              <h1 className="page-title">Time Picker</h1>
              <p className="page-desc">
                {t("Pemilih waktu kustom dengan popup jam dan menit scrollable, tampilan digital interaktif, tanpa menggunakan picker bawaan browser.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={timeSize}
                      onChange={(e) => setTimeSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={timeUse12}
                      onChange={(e) => setTimeUse12(e.target.checked)}
                    />
                    use12Hours
                  </label>
                  <div className="tool-group">
                    <label>minuteStep:</label>
                    <select
                      className="select-control"
                      value={timeStep}
                      onChange={(e) => setTimeStep(Number(e.target.value))}
                    >
                      <option value={1}>1</option>
                      <option value={5}>5</option>
                      <option value={15}>15</option>
                      <option value={30}>30</option>
                    </select>
                  </div>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <TimePicker
                      label={t("Jadwal Eksekusi Batch Job")}
                      value={timeVal}
                      onChange={setTimeVal}
                      size={timeSize}
                      use12Hours={timeUse12}
                      minuteStep={timeStep}
                      helperText={t("Klik untuk memilih jam dan menit secara kustom tanpa picker bawaan browser.")}
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<TimePicker
  label="Jadwal Eksekusi Batch Job"
  value="${timeVal}"
  onChange={setTimeVal}
  size="${timeSize}"
  ${timeUse12 ? "use12Hours\n  " : ""}${timeStep !== 1 ? `minuteStep={${timeStep}}\n  ` : ""}showPresets
  required
/>`}
                  language="tsx"
                  filename="TimePickerDemo.tsx"
                  breadcrumb="src > components > TimePicker.tsx > <TimePicker>"
                />
              </div>
            </div>

            <PropsTable tab="timepicker" />
          </div>
        )}

        {/* ================= DATE TIME PICKER ================= */}
        {activeTab === "datetimepicker" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / DateTimePicker")}</div>
            <header className="page-header">
              <h1 className="page-title">DateTime Picker</h1>
              <p className="page-desc">
                {t("Solusi terpadu penanggalan & waktu: menggabungkan kalender kustom dan pemilih waktu dual-column dalam satu popover interaktif.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={dateTimeSize}
                      onChange={(e) => setDateTimeSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={dateTimeUse12}
                      onChange={(e) => setDateTimeUse12(e.target.checked)}
                    />
                    use12Hours
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={weekStartMonday}
                      onChange={(e) => setWeekStartMonday(e.target.checked)}
                    />
                    firstDayOfWeek = 1
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={disableWeekend}
                      onChange={(e) => setDisableWeekend(e.target.checked)}
                    />
                    {t("isDateDisabled: akhir pekan")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={limitMonth}
                      onChange={(e) => setLimitMonth(e.target.checked)}
                    />
                    {t("minDate / maxDate: Okt 2026")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div className="form-demo-stack">
                    <DateTimePicker
                      label={t("Jadwal Publikasi Konten (Tanggal & Jam)")}
                      value={dateTimeVal}
                      onChange={setDateTimeVal}
                      size={dateTimeSize}
                      use12Hours={dateTimeUse12}
                      firstDayOfWeek={firstDayOfWeek}
                      isDateDisabled={disableWeekend ? isWeekend : undefined}
                      minDate={minDateLimit}
                      maxDate={maxDateLimit}
                      helperText={t("Pilih tanggal di panel kiri dan jam/menit di panel kanan popover.")}
                      required
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<DateTimePicker
  label="Jadwal Publikasi Konten"
  value="${dateTimeVal}"
  onChange={setDateTimeVal}
  size="${dateTimeSize}"
  ${dateTimeUse12 ? "use12Hours\n  " : ""}${weekStartMonday ? "firstDayOfWeek={1}\n  " : ""}${disableWeekend ? "isDateDisabled={(d) => [0, 6].includes(new Date(d).getDay())}\n  " : ""}${limitMonth ? 'minDate="2026-10-01"\n  maxDate="2026-10-31"\n  ' : ""}showPresets
  required
/>`}
                  language="tsx"
                  filename="DateTimePickerDemo.tsx"
                  breadcrumb="src > components > DateTimePicker.tsx > <DateTimePicker>"
                />
              </div>
            </div>

            <PropsTable tab="datetimepicker" />
          </div>
        )}

        {/* ================= DATE RANGE PICKER ================= */}
        {activeTab === "daterangepicker" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / DateRangePicker")}</div>
            <header className="page-header">
              <h1 className="page-title">Date Range Picker</h1>
              <p className="page-desc">
                {t("Seleksi rentang tanggal awal dan akhir (Start - End) dengan kalender range kustom, hover preview, dan kalkulasi otomatis total durasi hari.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Date Range Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={weekStartMonday}
                      onChange={(e) => setWeekStartMonday(e.target.checked)}
                    />
                    {t("firstDayOfWeek = 1 (Senin)")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={limitMonth}
                      onChange={(e) => setLimitMonth(e.target.checked)}
                    />
                    {t("minDate / maxDate: Okt 2026")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem" }}>
                  <div style={{ width: "100%", maxWidth: "480px" }}>
                    <DateRangePicker
                      label={t("Filter Periode Analitik")}
                      value={dateRange}
                      onChange={setDateRange}
                      firstDayOfWeek={firstDayOfWeek}
                      minDate={minDateLimit}
                      maxDate={maxDateLimit}
                    />
                  </div>
                </div>

                <CodeEditor
                  code={`<DateRangePicker
  label="Filter Periode Analitik"
  value={{
    startDate: "${dateRange.startDate}",
    endDate: "${dateRange.endDate}",
  }}
  onChange={setDateRange}
/>`}
                  language="tsx"
                  filename="DateRangePickerDemo.tsx"
                  breadcrumb="src > components > DateRangePicker.tsx > <DateRangePicker>"
                />
              </div>
            </div>

            <PropsTable tab="daterangepicker" />
          </div>
        )}

        {/* ================= CALENDAR (STANDALONE) ================= */}
        {activeTab === "calendar" && (
          <div>
            <div className="breadcrumb">{t("Components / Filter & Date / Calendar")}</div>
            <header className="page-header">
              <h1 className="page-title">Calendar</h1>
              <p className="page-desc">
                {t("Komponen kalender mandiri (inline) dengan mode single & range, seleksi cepat bulan/tahun, dan styling token Skrewww yang elegan.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Inline Calendar Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={weekStartMonday}
                      onChange={(e) => setWeekStartMonday(e.target.checked)}
                    />
                    {t("firstDayOfWeek = 1 (Senin)")}</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={disableWeekend}
                      onChange={(e) => setDisableWeekend(e.target.checked)}
                    />
                    {t("isDateDisabled: akhir pekan")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={limitMonth}
                      onChange={(e) => setLimitMonth(e.target.checked)}
                    />
                    {t("minDate / maxDate: Okt 2026")}</label>
                  <div className="tool-group">
                    <label>{t("mode:")}</label>
                    <select
                      className="select-control"
                      value={calMode}
                      onChange={(e) => setCalMode(e.target.value as "single" | "range")}
                    >
                      <option value="single">single</option>
                      <option value="range">range</option>
                    </select>
                  </div>
                </div>

                <div className="preview-canvas" style={{ padding: "2.5rem", display: "flex", justifyContent: "center" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                    <Calendar
                      mode={calMode}
                      value={calendarVal}
                      onChange={setCalendarVal}
                      rangeValue={calRange}
                      onRangeChange={setCalRange}
                      minDate={minDateLimit}
                      maxDate={maxDateLimit}
                      firstDayOfWeek={firstDayOfWeek}
                      isDateDisabled={disableWeekend ? isWeekend : undefined}
                      showTodayButton
                      showClearButton
                      onClear={() => (calMode === "range" ? setCalRange({ startDate: "", endDate: "" }) : setCalendarVal(""))}
                    />
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                      {t("Tanggal terpilih:")}{" "}
                      <strong style={{ color: "var(--ui-primary-text)" }}>
                        {calMode === "range"
                          ? calRange.startDate && calRange.endDate
                            ? `${calRange.startDate} → ${calRange.endDate}`
                            : t("Belum ada")
                          : calendarVal || t("Belum ada")}
                      </strong>
                    </div>
                  </div>
                </div>

                <CodeEditor
                  code={`<Calendar
  mode="${calMode}"
  ${calMode === "range" ? "rangeValue={range}\n  onRangeChange={setRange}" : `value="${calendarVal}"\n  onChange={setCalendarVal}`}
  ${limitMonth ? 'minDate="2026-10-01"\n  maxDate="2026-10-31"\n  ' : ""}  ${weekStartMonday ? "firstDayOfWeek={1}\n  " : ""}${disableWeekend ? "isDateDisabled={(d) => [0, 6].includes(new Date(d).getDay())}\n  " : ""}showTodayButton
  showClearButton
/>`}
                  language="tsx"
                  filename="CalendarDemo.tsx"
                  breadcrumb="src > components > Calendar.tsx > <Calendar>"
                />
              </div>
            </div>

            <PropsTable tab="calendar" />
          </div>
        )}

        {/* ================= BUTTON ================= */}
        {activeTab === "button" && (
          <div>
            <div className="breadcrumb">{t("Components / Actions / Button")}</div>
            <header className="page-header">
              <h1 className="page-title">Button</h1>
              <p className="page-desc">
                {t("Pemicu interaksi pengguna dengan status loading, ikon, dan varian yang terkalibrasi secara presisi.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Variant:")}</label>
                    <select
                      className="select-control"
                      value={btnVariant}
                      onChange={(e) => setBtnVariant(e.target.value as any)}
                    >
                      <option value="primary">primary</option>
                      <option value="secondary">secondary</option>
                      <option value="outline">outline</option>
                      <option value="ghost">ghost</option>
                      <option value="danger">danger</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={btnSize}
                      onChange={(e) => setBtnSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={btnLoading}
                      onChange={(e) => setBtnLoading(e.target.checked)}
                    />
                    isLoading
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={btnDisabled}
                      onChange={(e) => setBtnDisabled(e.target.checked)}
                    />
                    disabled
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={btnFullWidth}
                      onChange={(e) => setBtnFullWidth(e.target.checked)}
                    />
                    fullWidth
                  </label>

                  <div className="tool-group">
                    <label>{t("Text:")}</label>
                    <input
                      type="text"
                      className="select-control"
                      value={btnText}
                      onChange={(e) => setBtnText(e.target.value)}
                      style={{ width: "120px" }}
                    />
                  </div>
                </div>

                <div className="preview-canvas">
                  <Button
                    variant={btnVariant}
                    size={btnSize}
                    isLoading={btnLoading}
                    disabled={btnDisabled}
                    fullWidth={btnFullWidth}
                  >
                    {btnText}
                  </Button>
                </div>

                <CodeEditor
                  code={`<Button variant="${btnVariant}" size="${btnSize}"${btnLoading ? " isLoading" : ""}${btnDisabled ? " disabled" : ""}${btnFullWidth ? " fullWidth" : ""}>
  ${btnText}
</Button>`}
                  language="tsx"
                  filename="ButtonDemo.tsx"
                  breadcrumb="src > components > Button.tsx > <Button>"
                />
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-heading">{t("All Variants")}</h2>
              <div className="preview-box">
                <div className="preview-canvas" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <Button variant="primary">{t("Primary Action")}</Button>
                  <Button variant="secondary">{t("Secondary Action")}</Button>
                  <Button variant="outline">{t("Outline")}</Button>
                  <Button variant="ghost">{t("Ghost")}</Button>
                </div>
              </div>
            </div>

            <PropsTable tab="button" />
          </div>
        )}

        {activeTab === "spinner" && <SpinnerPage />}
        {activeTab === "progress" && <ProgressPage />}
        {activeTab === "alert" && <AlertPage />}
        {activeTab === "tabs" && <TabsPage />}
        {activeTab === "modal" && <ModalPage />}
        {activeTab === "tooltip" && <TooltipPage />}
        {activeTab === "breadcrumb" && <BreadcrumbPage />}
        {activeTab === "pagination" && <PaginationPage />}
        {activeTab === "drawer" && <DrawerPage />}
        {activeTab === "popover" && <PopoverPage />}
        {activeTab === "dropdown" && <DropdownMenuPage />}
        {activeTab === "toast" && <ToastPage />}
        {activeTab === "slider" && <SliderPage />}
        {activeTab === "separator" && <SeparatorPage />}
        {activeTab === "combobox" && <ComboboxPage />}
        {activeTab === "skeleton" && <SkeletonPage />}
        {activeTab === "numberinput" && <NumberInputPage />}
        {activeTab === "otpinput" && <OTPInputPage />}
        {activeTab === "rating" && <RatingPage />}
        {activeTab === "segmented" && <SegmentedControlPage />}
        {activeTab === "taginput" && <TagInputPage />}
        {activeTab === "fileupload" && <FileUploadPage />}
        {activeTab === "stepper" && <StepperPage />}
        {activeTab === "emptystate" && <EmptyStatePage />}
        {activeTab === "link" && <LinkPage />}
        {activeTab === "toggle" && <TogglePage />}
        {activeTab === "copybutton" && <CopyButtonPage />}
        {activeTab === "stat" && <StatPage />}
        {activeTab === "timeline" && <TimelinePage />}
        {activeTab === "list" && <ListPage />}
        {activeTab === "tree" && <TreePage />}
        {activeTab === "carousel" && <CarouselPage />}
        {activeTab === "countdown" && <CountdownPage />}
        {activeTab === "command" && <CommandPage />}
        {activeTab === "navbar" && <NavbarPage />}
        {activeTab === "contextmenu" && <ContextMenuPage />}
        {activeTab === "alertdialog" && <AlertDialogPage />}
        {activeTab === "menubar" && <MenubarPage />}
        {activeTab === "megamenu" && <MegaMenuPage />}
        {activeTab === "field" && <FieldPage />}
        {activeTab === "colorpicker" && <ColorPickerPage />}
        {activeTab === "sidebar" && <SidebarPage />}

        {/* ================= TABLE ================= */}
        {activeTab === "table" && (
          <div>
            <div className="breadcrumb">{t("Components / Data Display / Table")}</div>
            <header className="page-header">
              <h1 className="page-title">Table</h1>
              <p className="page-desc">
                {t("Tabel data berbasis TanStack Table: sorting, pencarian, pagination, dan pemilihan baris. Kolom didefinisikan dengan")}{" "}<code>ColumnDef</code> {t("TanStack, jadi semua fitur kolom (accessor, cell, header kustom) tersedia.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select className="select-control" value={tblSize} onChange={(e) => setTblSize(e.target.value as any)}>
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblSelectable} onChange={(e) => setTblSelectable(e.target.checked)} />
                    selectable
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblSearchable} onChange={(e) => setTblSearchable(e.target.checked)} />
                    searchable
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblPagination} onChange={(e) => setTblPagination(e.target.checked)} />
                    pagination
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblStriped} onChange={(e) => setTblStriped(e.target.checked)} />
                    striped
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblHoverable} onChange={(e) => setTblHoverable(e.target.checked)} />
                    hoverable
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblBordered} onChange={(e) => setTblBordered(e.target.checked)} />
                    bordered
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblSticky} onChange={(e) => setTblSticky(e.target.checked)} />
                    stickyHeader
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblResizable} onChange={(e) => setTblResizable(e.target.checked)} />
                    resizableColumns
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblStickyCol} onChange={(e) => setTblStickyCol(e.target.checked)} />
                    stickyFirstColumn
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblExpand} onChange={(e) => { setTblExpand(e.target.checked); if (e.target.checked) setTblVirtual(false); }} />
                    renderSubRow
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblVirtual} onChange={(e) => { setTblVirtual(e.target.checked); if (e.target.checked) { setTblExpand(false); setTblPagination(false); } }} />
                    {t("virtualize (500 baris)")}</label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblLoading} onChange={(e) => setTblLoading(e.target.checked)} />
                    isLoading
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={tblEmpty} onChange={(e) => setTblEmpty(e.target.checked)} />
                    {t("data kosong")}</label>
                </div>

                <div className="preview-canvas" style={{ display: "block" }}>
                  <Table
                    data={tblEmpty ? [] : tblVirtual ? BIG_USERS : DEMO_USERS}
                    columns={demoColumns}
                    size={tblSize}
                    selectable={tblSelectable}
                    searchable={tblSearchable}
                    pagination={tblPagination}
                    pageSize={5}
                    pageSizeOptions={[5, 10, 20]}
                    striped={tblStriped}
                    hoverable={tblHoverable}
                    bordered={tblBordered}
                    stickyHeader={tblSticky}
                    isLoading={tblLoading}
                    resizableColumns={tblResizable}
                    stickyFirstColumn={tblStickyCol}
                    virtualize={tblVirtual}
                    height={320}
                    renderSubRow={tblExpand ? (u) => <p style={{ margin: 0, fontSize: 13 }}><strong>{u.name}</strong> · {u.email} · {t("Bergabung")} {u.joined}</p> : undefined}
                    getRowId={(row) => String(row.id)}
                    onSelectionChange={setTblSelected}
                    caption={t("Daftar pengguna")}
                  />
                  {tblSelectable && (
                    <p style={{ marginTop: "0.75rem", fontSize: "0.8125rem", opacity: 0.7 }}>
                      {t("Terpilih:")}{" "}{tblSelected.length ? tblSelected.map((u) => u.name).join(", ") : "—"}
                    </p>
                  )}
                </div>

                <CodeEditor
                  code={`import { Table, createColumnHelper } from "@pradnyakuswara/ui";

type User = { id: number; name: string; email: string; role: string };

const col = createColumnHelper<User>();
const columns = [
  col.accessor("name", { header: "Nama" }),
  col.accessor("email", { header: "Email" }),
  col.accessor("role", { header: "Peran" }),
];

<Table
  data={users}
  columns={columns}
  size="${tblSize}"${tblSelectable ? "\n  selectable" : ""}${tblSearchable ? "\n  searchable" : ""}${tblPagination ? "\n  pagination\n  pageSize={5}\n  pageSizeOptions={[5, 10, 20]}" : ""}${tblStriped ? "\n  striped" : ""}${!tblHoverable ? "\n  hoverable={false}" : ""}${tblBordered ? "\n  bordered" : ""}${tblSticky ? "\n  stickyHeader" : ""}${tblLoading ? "\n  isLoading" : ""}
  getRowId={(row) => String(row.id)}${tblResizable ? "\n  resizableColumns" : ""}${tblStickyCol ? "\n  stickyFirstColumn" : ""}${tblExpand ? "\n  renderSubRow={(user) => <UserDetail user={user} />}" : ""}${tblVirtual ? "\n  virtualize\n  height={320}\n  rowHeight={44}" : ""}
/>`}
                  language="tsx"
                />
              </div>
            </div>

            <PropsTable tab="table" />
          </div>
        )}

        {/* ================= BADGE ================= */}
        {activeTab === "badge" && (
          <div>
            <div className="breadcrumb">{t("Components / Data Display / Badge")}</div>
            <header className="page-header">
              <h1 className="page-title">Badge</h1>
              <p className="page-desc">
                {t("Label status ringkas dan elegan untuk menandai status akun, tag kategori, atau notifikasi.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Variant:")}</label>
                    <select
                      className="select-control"
                      value={badgeVariant}
                      onChange={(e) => setBadgeVariant(e.target.value as any)}
                    >
                      <option value="default">default</option>
                      <option value="primary">primary</option>
                      <option value="secondary">secondary</option>
                      <option value="success">success</option>
                      <option value="warning">warning</option>
                      <option value="danger">danger</option>
                      <option value="outline">outline</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={badgeSize}
                      onChange={(e) => setBadgeSize(e.target.value as any)}
                    >
                      <option value="sm">sm</option>
                      <option value="md">md</option>
                      <option value="lg">lg</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={badgeDot}
                      onChange={(e) => setBadgeDot(e.target.checked)}
                    />
                    {t("Status Dot")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={badgePing}
                      disabled={!badgeDot}
                      onChange={(e) => setBadgePing(e.target.checked)}
                    />
                    {t("Pulsing Ping")}</label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={badgeIcon}
                      onChange={(e) => setBadgeIcon(e.target.checked)}
                    />
                    icon
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={badgeRemovable}
                      onChange={(e) => { setBadgeRemovable(e.target.checked); setBadgeRemoved(false); }}
                    />
                    onRemove
                  </label>

                  <div className="tool-group">
                    <label>{t("Text:")}</label>
                    <input
                      type="text"
                      className="select-control"
                      value={badgeText}
                      onChange={(e) => setBadgeText(e.target.value)}
                      style={{ width: "130px" }}
                    />
                  </div>
                </div>

                <div className="preview-canvas">
                  {badgeRemoved ? (
                    <Button variant="secondary" size="sm" onClick={() => setBadgeRemoved(false)}>
                      {t("Tampilkan lagi")}</Button>
                  ) : (
                    <Badge
                      variant={badgeVariant}
                      size={badgeSize}
                      dot={badgeDot}
                      ping={badgePing}
                      icon={
                        badgeIcon ? (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : undefined
                      }
                      onRemove={badgeRemovable ? () => setBadgeRemoved(true) : undefined}
                    >
                      {badgeText === "Feature Ready" ? t("Feature Ready") : badgeText}
                    </Badge>
                  )}
                </div>

                <CodeEditor
                  code={`<Badge variant="${badgeVariant}" size="${badgeSize}"${badgeDot ? " dot" : ""}${badgePing ? " ping" : ""}${badgeIcon ? " icon={<CheckIcon />}" : ""}${badgeRemovable ? " onRemove={() => {}}" : ""}>
  ${badgeText}
</Badge>`}
                  language="tsx"
                  filename="BadgeDemo.tsx"
                  breadcrumb="src > components > Badge.tsx > <Badge>"
                />
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-heading">{t("Status Presets")}</h2>
              <div className="preview-box">
                <div className="preview-canvas" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Badge variant="default" dot>{t("Offline")}</Badge>
                  <Badge variant="primary" dot ping>{t("In Progress")}</Badge>
                  <Badge variant="success" dot>{t("Live System")}</Badge>
                  <Badge variant="warning" dot>{t("Needs Review")}</Badge>
                  <Badge variant="danger" dot>{t("High Priority")}</Badge>
                  <Badge variant="outline">v2.4.0-beta</Badge>
                </div>
              </div>
            </div>

            <PropsTable tab="badge" />
          </div>
        )}

        {/* ================= CARD ================= */}
        {activeTab === "card" && (
          <div>
            <div className="breadcrumb">{t("Components / Layout / Card")}</div>
            <header className="page-header">
              <h1 className="page-title">Card</h1>
              <p className="page-desc">
                {t("Wadah konten modular dengan struktur terpisah: Header, Title, Description, Content, dan Footer.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Variant:")}</label>
                    <select
                      className="select-control"
                      value={cardVariant}
                      onChange={(e) => setCardVariant(e.target.value as any)}
                    >
                      <option value="default">default</option>
                      <option value="outline">outline</option>
                      <option value="ghost">ghost</option>
                    </select>
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={cardHoverable}
                      onChange={(e) => setCardHoverable(e.target.checked)}
                    />
                    {t("hoverable (elevate on hover)")}</label>
                </div>

                <div className="preview-canvas" style={{ padding: "2rem" }}>
                  <div style={{ maxWidth: "420px", width: "100%" }}>
                    <Card variant={cardVariant} hoverable={cardHoverable}>
                      <CardHeader>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <CardTitle>{t("Enterprise Analytics")}</CardTitle>
                          <Badge variant="success" dot>{t("Active")}</Badge>
                        </div>
                        <CardDescription>
                          {t("Real-time telemetry and throughput reports for your cluster.")}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                          <span style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>{t("Uptime")}</span>
                          <span style={{ fontWeight: 700 }}>99.98%</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>{t("API Latency")}</span>
                          <span style={{ fontWeight: 700, color: "var(--ui-primary-text)" }}>24ms</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" size="sm">{t("Download Log")}</Button>
                        <Button variant="primary" size="sm">{t("Manage Cluster")}</Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>

                <CodeEditor
                  code={`<Card variant="${cardVariant}"${cardHoverable ? " hoverable" : ""}>
  <CardHeader>
    <CardTitle>Enterprise Analytics</CardTitle>
    <CardDescription>Real-time telemetry and throughput reports.</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Body content */}
  </CardContent>
  <CardFooter>
    <Button variant="primary" size="sm">Manage</Button>
  </CardFooter>
</Card>`}
                  language="tsx"
                  filename="CardDemo.tsx"
                  breadcrumb="src > components > Card.tsx > <Card>"
                />
              </div>
            </div>

            <PropsTable tab="card" />
          </div>
        )}

        {/* ================= ACCORDION & COLLAPSE ================= */}
        {(activeTab === "accordion" || activeTab === "collapse") && (
          <div>
            <div className="breadcrumb">{t("Components / Disclosure /")}{" "}{activeTab === "collapse" ? t("Collapse") : "Accordion"}</div>
            <header className="page-header">
              <h1 className="page-title">{activeTab === "collapse" ? "Collapse & Accordion" : "Accordion"}</h1>
              <p className="page-desc">
                {t("Panel pembuka/penutup interaktif dengan animasi halus, ikon chevron rotasi, dan aksesibilitas keyboard WAI-ARIA.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Single Open (FAQ Pattern)")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={accCollapsible}
                      onChange={(e) => setAccCollapsible(e.target.checked)}
                    />
                    collapsible
                  </label>
                </div>

                <div className="preview-canvas" style={{ padding: "2rem" }}>
                  <div style={{ maxWidth: "600px", width: "100%" }}>
                    <Accordion type="single" collapsible={accCollapsible} defaultValue="item-1">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>{t("Bagaimana cara menginstal library ini?")}</AccordionTrigger>
                        <AccordionContent>
                          {t("Jalankan")}{" "}<code>pnpm add @pradnyakuswara/ui</code> {t("di direktori proyek Anda. Jangan lupa untuk mengimpor file CSS")}{" "}<code>@pradnyakuswara/ui/styles.css</code> {t("di entry file utama.")}</AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="item-2">
                        <AccordionTrigger>{t("Apakah mendukung Server Components (RSC)?")}</AccordionTrigger>
                        <AccordionContent>
                          {t("Ya, komponen murni presentation seperti Badge, Card, dan Kbd bekerja sempurna di React Server Components. Komponen interaktif memiliki directive client-side.")}</AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="item-3">
                        <AccordionTrigger>{t("Bagaimana dengan kustomisasi CSS?")}</AccordionTrigger>
                        <AccordionContent>
                          {t("Setiap komponen mengekspos prop")}{" "}<code>className</code> {t("dan mendukung token CSS Variables standar untuk kemudahan theming tanpa lock-in vendor.")}</AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>

                <CodeEditor
                  code={`<Accordion type="single"${accCollapsible ? "" : " collapsible={false}"} defaultValue="item-1">
  <AccordionItem value="item-1">
    <AccordionTrigger>Bagaimana cara menginstal library ini?</AccordionTrigger>
    <AccordionContent>
      Jalankan \`pnpm add @pradnyakuswara/ui\` di terminal Anda.
    </AccordionContent>
  </AccordionItem>
</Accordion>`}
                  language="tsx"
                  filename="AccordionDemo.tsx"
                  breadcrumb="src > components > Accordion.tsx > <Accordion>"
                />
              </div>
            </div>

            <PropsTable tab={activeTab} />
          </div>
        )}

        {/* ================= AVATAR ================= */}
        {activeTab === "avatar" && (
          <div>
            <div className="breadcrumb">{t("Components / Data Display / Avatar")}</div>
            <header className="page-header">
              <h1 className="page-title">Avatar</h1>
              <p className="page-desc">
                {t("Representasi visual pengguna dengan dukungan gambar, inisial otomatis fallback, status badge, dan tumpukan AvatarGroup.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Interactive Playground")}</h2>
              <div className="preview-box">
                <div className="playground-toolbar">
                  <div className="tool-group">
                    <label>{t("Size:")}</label>
                    <select
                      className="select-control"
                      value={avatarSize}
                      onChange={(e) => setAvatarSize(e.target.value as any)}
                    >
                      <option value="xs">xs (24px)</option>
                      <option value="sm">sm (32px)</option>
                      <option value="md">md (40px)</option>
                      <option value="lg">lg (48px)</option>
                      <option value="xl">xl (64px)</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Shape:")}</label>
                    <select
                      className="select-control"
                      value={avatarShape}
                      onChange={(e) => setAvatarShape(e.target.value as any)}
                    >
                      <option value="circle">circle</option>
                      <option value="rounded">rounded</option>
                      <option value="square">square</option>
                    </select>
                  </div>

                  <div className="tool-group">
                    <label>{t("Status:")}</label>
                    <select
                      className="select-control"
                      value={avatarStatus}
                      onChange={(e) => setAvatarStatus(e.target.value as any)}
                    >
                      <option value="online">online</option>
                      <option value="busy">busy</option>
                      <option value="away">away</option>
                      <option value="offline">offline</option>
                    </select>
                  </div>
                </div>

                <div className="preview-canvas" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
                  <Avatar
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                    alt="Pradnya Kuswara"
                    size={avatarSize}
                    shape={avatarShape}
                    status={avatarStatus}
                  />

                  {/* Fallback Initials */}
                  <Avatar
                    name="Budi Santoso"
                    size={avatarSize}
                    shape={avatarShape}
                    status={avatarStatus}
                  />
                </div>

                <CodeEditor
                  code={`<Avatar
  src="https://images.unsplash.com/photo-..."
  alt="Pradnya Kuswara"
  size="${avatarSize}"
  shape="${avatarShape}"
  status="${avatarStatus}"
/>

{/* Inisial otomatis dari prop name */}
<Avatar name="Budi Santoso" size="${avatarSize}" />`}
                  language="tsx"
                  filename="AvatarDemo.tsx"
                  breadcrumb="src > components > Avatar.tsx > <Avatar>"
                />
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-heading">{t("Avatar Group (Stacked Team)")}</h2>
              <div className="preview-box">
                <div className="preview-canvas">
                  <AvatarGroup max={4} size="md">
                    <Avatar alt="Alex Morgan" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120" />
                    <Avatar alt="Sarah Jenkins" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120" />
                    <Avatar alt="David Chen" src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120" />
                    <Avatar alt="Emilia Clark" />
                    <Avatar alt="John Doe" />
                  </AvatarGroup>
                </div>

                <CodeEditor
                  code={`<AvatarGroup max={4} size="md">
  <Avatar src="/user1.jpg" alt="Alex" />
  <Avatar src="/user2.jpg" alt="Sarah" />
  <Avatar src="/user3.jpg" alt="David" />
  <Avatar alt="Emilia Clark" />
  <Avatar alt="John Doe" />
</AvatarGroup>`}
                  language="tsx"
                  filename="AvatarGroupDemo.tsx"
                  breadcrumb="src > components > Avatar.tsx > <AvatarGroup>"
                />
              </div>
            </div>

            <PropsTable tab="avatar" />
          </div>
        )}

        {/* ================= KBD ================= */}
        {activeTab === "kbd" && (
          <div>
            <div className="breadcrumb">{t("Components / Data Display / Kbd")}</div>
            <header className="page-header">
              <h1 className="page-title">Kbd</h1>
              <p className="page-desc">
                {t("Badge tombol keyboard taktil ala hardware untuk menampilkan shortcut navigasi atau instruksi input.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Keyboard Shortcuts")}</h2>
              <div className="preview-box">
                <div className="preview-canvas" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: "var(--text-secondary)", width: "160px", fontSize: "0.9rem" }}>{t("Command Palette:")}</span>
                    <Kbd>⌘</Kbd>
                    <span>+</span>
                    <Kbd>K</Kbd>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: "var(--text-secondary)", width: "160px", fontSize: "0.9rem" }}>{t("Toggle Sidebar:")}</span>
                    <Kbd>Ctrl</Kbd>
                    <span>+</span>
                    <Kbd>B</Kbd>
                  </div>
                </div>

                <CodeEditor
                  code={`<div className="search-trigger">
  <span>Search docs...</span>
  <Kbd size="sm">⌘</Kbd>
  <Kbd size="sm">K</Kbd>
</div>`}
                  language="tsx"
                  filename="KbdDemo.tsx"
                  breadcrumb="src > components > Kbd.tsx > <Kbd>"
                />
              </div>
            </div>

            <PropsTable tab="kbd" />
          </div>
        )}

        {/* ================= CHAT BUBBLE ================= */}
        {activeTab === "chatbubble" && (
          <div>
            <div className="breadcrumb">{t("Components / Feedback / Chat bubble")}</div>
            <header className="page-header">
              <h1 className="page-title">Chat Bubble</h1>
              <p className="page-desc">
                {t("Elemen gelembung obrolan untuk percakapan teks dengan posisi masuk/keluar, info pengirim, dan tanda status pesan.")}</p>
            </header>

            <div className="section-block">
              <h2 className="section-heading">{t("Conversation Thread")}</h2>
              <div className="preview-box">
                <div className="preview-canvas" style={{ padding: "2rem" }}>
                  <div style={{ maxWidth: "480px", width: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
                      <Avatar
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                        size="sm"
                        status="online"
                      />
                      <ChatBubble placement="start">
                        <ChatBubbleHeader>
                          <span style={{ fontWeight: 700 }}>Pradnya</span>
                          <span>12:45 PM</span>
                        </ChatBubbleHeader>
                        <ChatBubbleMessage variant="default">
                          {t("Halo! Apakah komponen Form & Date Picker sudah terintegrasi ke library?")}</ChatBubbleMessage>
                      </ChatBubble>
                    </div>

                    <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginBottom: "0.5rem" }}>
                      <ChatBubble placement="end">
                        <ChatBubbleHeader>
                          <span>12:46 PM</span>
                          <span style={{ fontWeight: 700 }}>{t("You")}</span>
                        </ChatBubbleHeader>
                        <ChatBubbleMessage variant="primary">
                          {t("Sudah! Ada Input, Textarea, Select, Switch, Checkbox, Radio, FilterChip, DatePicker, DateRangePicker, dan TimePicker!")}</ChatBubbleMessage>
                        <ChatBubbleFooter>{t("Delivered ✓✓")}</ChatBubbleFooter>
                      </ChatBubble>
                      <Avatar alt={t("You")} size="sm" />
                    </div>
                  </div>
                </div>

                <CodeEditor
                  code={`<ChatBubble placement="start">
  <ChatBubbleHeader>
    <span>Pradnya</span>
    <span>12:45 PM</span>
  </ChatBubbleHeader>
  <ChatBubbleMessage variant="default">
    Halo! Apakah komponen baru sudah selesai?
  </ChatBubbleMessage>
</ChatBubble>

<ChatBubble placement="end">
  <ChatBubbleMessage variant="primary">
    Sudah! Desain clean dan siap pakai.
  </ChatBubbleMessage>
  <ChatBubbleFooter>Delivered ✓✓</ChatBubbleFooter>
</ChatBubble>`}
                  language="tsx"
                  filename="ChatBubbleDemo.tsx"
                  breadcrumb="src > components > ChatBubble.tsx > <ChatBubble>"
                />
              </div>
            </div>

            <PropsTable tab="chatbubble" />
          </div>
        )}

        {/* ================= SOON PLACEHOLDERS ================= */}
        {allItems.some((item) => item.id === activeTab && item.status === "soon") && (
          <div>
            <div className="breadcrumb">{t("Components /")}{" "}{activeTab}</div>
            <header className="page-header">
              <h1 className="page-title" style={{ textTransform: "capitalize" }}>
                {allItems.find((c) => c.id === activeTab)?.name || activeTab}
              </h1>
              <p className="page-desc">{t("Komponen ini dijadwalkan pada roadmap rilis berikutnya.")}</p>
            </header>
            <div className="guide-card" style={{ textAlign: "center", padding: "3.5rem 2rem" }}>
              <div style={{ display: "inline-flex", padding: "0.75rem", borderRadius: "var(--radius-md)", background: "var(--bg-subtle)", border: "1px solid var(--border-color)", color: "var(--text-secondary)", marginBottom: "1rem" }}>
                <NavIcon id={activeTab} />
              </div>
              <h3 style={{ fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "0.4rem" }}>{t("Scheduled in Roadmap")}</h3>
              <p style={{ color: "var(--text-muted)", maxWidth: "420px", margin: "0 auto", fontSize: "0.85rem" }}>
                {t("Komponen")}{" "}<code>{activeTab}</code> {t("sedang dipersiapkan sesuai spesifikasi design token Skrewww.")}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
