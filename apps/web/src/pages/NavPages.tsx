import { useState } from "react";
import {
  Badge,
  Button,
  CommandPalette,
  Navbar,
  NavbarLink,
  Sidebar,
  SidebarItem,
  SidebarSection,
  type CommandItem,
} from "@kojidev-io/nirma-ui";
import { Check, Page } from "./ExtraPages";
import { useT } from "../i18n";

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// ---------------------------------------------------------------- Command
export function CommandPage() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const run = (name: string) => () => setLast(name);
  const items: CommandItem[] = [
    { id: "new", group: t("Aksi"), label: t("Buat proyek baru"), icon: icon("M12 5v14M5 12h14"), shortcut: ["Ctrl", "N"], onSelect: run(t("Buat proyek baru")) },
    { id: "search", group: t("Aksi"), label: t("Cari berkas"), description: t("Telusuri seluruh workspace"), icon: icon("m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"), keywords: ["find"], onSelect: run(t("Cari berkas")) },
    { id: "profile", group: t("Akun"), label: t("Buka profil"), icon: icon("M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"), onSelect: run(t("Buka profil")) },
    { id: "settings", group: t("Akun"), label: t("Pengaturan"), icon: icon("M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"), shortcut: ["Ctrl", ","], keywords: ["preferences"], onSelect: run(t("Pengaturan")) },
    { id: "logout", group: t("Akun"), label: t("Keluar (nonaktif)"), disabled: true },
  ];
  return (
    <Page
      crumb={t("Navigation & Overlay")}
      title="Command Palette"
      desc={t("Palet perintah ala Ctrl/Cmd+K: cari, navigasi dengan panah, dan jalankan dengan Enter.")}
      tab="command"
      toolbar={<span style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{t("Tekan Ctrl/Cmd + K, atau gunakan tombol.")}</span>}
      canvas={
        <>
          <Button onClick={() => setOpen(true)}>{t("Buka palet perintah")}</Button>
          {last && <Badge variant="primary">{t("Dijalankan:")}{" "}{last}</Badge>}
          <CommandPalette open={open} onOpenChange={setOpen} items={items} />
        </>
      }
      code={`const [open, setOpen] = useState(false);

<CommandPalette
  open={open}
  onOpenChange={setOpen}
  items={[
    { id: "new", group: "Aksi", label: "Buat proyek baru", shortcut: ["Ctrl", "N"], onSelect: createProject },
    { id: "settings", group: "Akun", label: "Pengaturan", keywords: ["preferences"], onSelect: openSettings },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Navbar
export function NavbarPage() {
  const t = useT();
  const [active, setActive] = useState("produk");
  const [sticky, setSticky] = useState(false);
  const [bordered, setBordered] = useState(true);
  const links = [
    ["produk", t("Produk")],
    ["harga", t("Harga")],
    ["docs", t("Dokumentasi")],
    ["blog", "Blog"],
  ];
  return (
    <Page
      crumb={t("Navigation & Overlay")}
      title="Navbar"
      desc={t("Bar navigasi atas dengan brand, tautan, dan aksi; berubah menjadi menu tombol di layar sempit.")}
      tab="navbar"
      toolbar={
        <>
          <Check label="bordered" checked={bordered} onChange={setBordered} />
          <Check label="sticky" checked={sticky} onChange={setSticky} />
        </>
      }
      canvas={
        <div style={{ width: "100%", border: "1px solid var(--border-color)", borderRadius: 6 }}>
          <Navbar sticky={sticky} bordered={bordered} brand={<span>NirmaUI</span>} actions={<Button size="sm">{t("Masuk")}</Button>}>
            {links.map(([id, label]) => (
              <NavbarLink
                key={id}
                href={`#${id}`}
                active={active === id}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(id);
                }}
              >
                {label}
              </NavbarLink>
            ))}
          </Navbar>
        </div>
      }
      code={`<Navbar brand={<span>NirmaUI</span>}${sticky ? " sticky" : ""}${bordered ? "" : " bordered={false}"} actions={<Button size="sm">Masuk</Button>}>
  <NavbarLink href="/produk" active>Produk</NavbarLink>
  <NavbarLink href="/harga">Harga</NavbarLink>
  <NavbarLink href="/docs">Dokumentasi</NavbarLink>
</Navbar>`}
    />
  );
}

// ---------------------------------------------------------------- Sidebar
export function SidebarPage() {
  const t = useT();
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("dashboard");
  const nav = (id: string, label: string, d: string, badge?: string) => (
    <SidebarItem
      key={id}
      href={`#${id}`}
      icon={icon(d)}
      badge={badge}
      active={active === id}
      onClick={(e) => {
        e.preventDefault();
        setActive(id);
      }}
    >
      {label}
    </SidebarItem>
  );
  return (
    <Page
      crumb={t("Navigation & Overlay")}
      title="Sidebar"
      desc={t("Navigasi samping bergrup dengan mode ringkas (ikon saja) yang tetap aksesibel.")}
      tab="sidebar"
      toolbar={<Check label="collapsed" checked={collapsed} onChange={setCollapsed} />}
      canvas={
        <div style={{ height: 340, width: "100%", display: "flex", border: "1px solid var(--border-color)", borderRadius: 6, overflow: "hidden" }}>
          <Sidebar
            collapsed={collapsed}
            header={collapsed ? "N" : "NirmaUI"}
            footer={<SidebarItem href="#help" icon={icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01")}>{t("Bantuan")}</SidebarItem>}
          >
            <SidebarSection>
              {nav("dashboard", "Dashboard", "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z")}
              {nav("inbox", t("Kotak masuk"), "M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z", "12")}
            </SidebarSection>
            <SidebarSection title={t("Workspace")}>
              {nav("projects", t("Proyek"), "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z")}
              {nav("team", t("Tim"), "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z")}
            </SidebarSection>
          </Sidebar>
          <div style={{ flex: 1, padding: "1rem", color: "var(--text-secondary)", fontSize: "0.875rem" }}>{t("Halaman:")}{" "}{active}</div>
        </div>
      }
      code={`<Sidebar collapsed={${collapsed}} header="NirmaUI">
  <SidebarSection>
    <SidebarItem href="/" icon={<HomeIcon />} active>Dashboard</SidebarItem>
    <SidebarItem href="/inbox" icon={<InboxIcon />} badge="12">Kotak masuk</SidebarItem>
  </SidebarSection>
  <SidebarSection title="Workspace">
    <SidebarItem href="/projects" icon={<FolderIcon />}>Proyek</SidebarItem>
  </SidebarSection>
</Sidebar>`}
    />
  );
}
