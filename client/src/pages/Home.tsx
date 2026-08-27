/**
 * Mercantile Ledger design reminder: a warm editorial dashboard with a cobalt-ledger rail.
 * All screens deliberately implement Loading → Error → Empty → Data in a consistent footprint.
 */
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Boxes,
  Check,
  CircleHelp,
  ClipboardList,
  LayoutDashboard,
  MoreHorizontal,
  PackagePlus,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";
import { EmptyState, ErrorMessage, SkeletonCard } from "@/components/states";

type ScreenKey = "Dashboard" | "Orders" | "Products" | "Customers";
type DemoState = "data" | "loading" | "error" | "empty";

type RecordItem = {
  primary: string;
  secondary: string;
  value: string;
  tag: string;
  initials?: string;
};

const screens: { label: ScreenKey; icon: typeof LayoutDashboard; blurb: string }[] = [
  { label: "Dashboard", icon: LayoutDashboard, blurb: "Today’s trade, recorded clearly." },
  { label: "Orders", icon: ClipboardList, blurb: "The latest orders in your ledger." },
  { label: "Products", icon: ShoppingBag, blurb: "A living record of your catalogue." },
  { label: "Customers", icon: Users, blurb: "People who have chosen your shop." },
];

const screenData: Record<ScreenKey, RecordItem[]> = {
  Dashboard: [
    { primary: "Today’s sales", secondary: "14% above last Tuesday", value: "$2,846", tag: "UPWARD" },
    { primary: "Orders placed", secondary: "Eight awaiting fulfilment", value: "38", tag: "IN MOTION" },
    { primary: "New customers", secondary: "Across web and retail", value: "12", tag: "NEW" },
  ],
  Orders: [
    { primary: "#SD-1048  ·  Juniper Studio", secondary: "Today, 10:42 AM  ·  3 items", value: "$184.00", tag: "PAID" },
    { primary: "#SD-1047  ·  M. Jones", secondary: "Today, 9:18 AM  ·  1 item", value: "$46.00", tag: "PACKING" },
    { primary: "#SD-1046  ·  Field Notes Co.", secondary: "Yesterday, 4:10 PM  ·  5 items", value: "$318.00", tag: "PAID" },
    { primary: "#SD-1045  ·  Gillian Adams", secondary: "Yesterday, 2:48 PM  ·  2 items", value: "$112.00", tag: "SHIPPED" },
  ],
  Products: [
    { primary: "Studio Apron / Cobalt", secondary: "SKU 104-APR  ·  16 in stock", value: "$48.00", tag: "ACTIVE" },
    { primary: "Canvas Market Tote", secondary: "SKU 082-TOT  ·  29 in stock", value: "$28.00", tag: "ACTIVE" },
    { primary: "Ledger Notebook / Grid", secondary: "SKU 046-NBK  ·  7 in stock", value: "$18.00", tag: "LOW STOCK" },
    { primary: "Brass Binder Clip Set", secondary: "SKU 015-CLP  ·  42 in stock", value: "$14.00", tag: "ACTIVE" },
  ],
  Customers: [
    { primary: "Juniper Studio", secondary: "3 orders  ·  Joined Aug 2026", value: "$612.00", tag: "RETURNING", initials: "JS" },
    { primary: "M. Jones", secondary: "1 order  ·  Joined today", value: "$46.00", tag: "NEW", initials: "MJ" },
    { primary: "Field Notes Co.", secondary: "5 orders  ·  Joined Jul 2026", value: "$1,142.00", tag: "RETURNING", initials: "FN" },
  ],
};

const emptyContent: Record<ScreenKey, { title: string; message: string; action: string; target: ScreenKey }> = {
  Dashboard: { title: "A quiet start is still a start.", message: "Sales, orders, and returning customers will be recorded here as your shop begins trading.", action: "View products", target: "Products" },
  Orders: { title: "No orders yet", message: "Your first customer order will appear here, with its status and total ready to review.", action: "Browse products", target: "Products" },
  Products: { title: "Your catalogue is waiting.", message: "Add a first product to give your shop something customers can discover and buy.", action: "Add a product", target: "Products" },
  Customers: { title: "No customers to list yet", message: "Customer records will appear here after your first order is placed.", action: "Review orders", target: "Orders" },
};

const errorCopy: Record<ScreenKey, string> = {
  Dashboard: "We couldn’t load today’s store overview. Check your connection and try again.",
  Orders: "We couldn’t load your orders. Check your connection and try again.",
  Products: "We couldn’t load your products. Check your connection and try again.",
  Customers: "We couldn’t load your customers. Check your connection and try again.",
};

function getWeekday() {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
}

function NavItem({ active, icon: Icon, label, onClick }: { active: boolean; icon: typeof LayoutDashboard; label: ScreenKey; onClick: () => void }) {
  return <button className={`nav-item ${active ? "active" : ""}`} onClick={onClick} type="button"><Icon size={18} strokeWidth={1.9} /><span>{label}</span></button>;
}

function LedgerRows({ screen, rows }: { screen: ScreenKey; rows: RecordItem[] }) {
  if (screen === "Dashboard") {
    return <div className="metric-grid">{rows.map((row) => <article className="metric-card" key={row.primary}><p className="metric-label">{row.primary}</p><p className="metric-number">{row.value}</p><div className="metric-note"><span className="metric-dot" />{row.secondary}</div></article>)}</div>;
  }
  return <div className="ledger-table"><div className="ledger-head"><span>{screen === "Orders" ? "ORDER / CUSTOMER" : screen === "Products" ? "PRODUCT" : "CUSTOMER"}</span><span>DETAILS</span><span>VALUE</span><span>STATUS</span><span /></div>{rows.map((row) => <article className="ledger-row" key={row.primary}><div className="record-title">{row.initials && <span className="avatar">{row.initials}</span>}<strong>{row.primary}</strong></div><span className="record-detail">{row.secondary}</span><strong className="record-value">{row.value}</strong><span className={`status-pill ${row.tag === "LOW STOCK" ? "warm" : ""}`}>{row.tag === "PAID" && <Check size={12} />}{row.tag}</span><button className="row-menu" type="button" aria-label={`More options for ${row.primary}`}><MoreHorizontal size={19} /></button></article>)}</div>;
}

function ContentState({ screen, state, retry, onAction }: { screen: ScreenKey; state: DemoState; retry: () => void; onAction: () => void }) {
  if (state === "loading") return <SkeletonCard count={screen === "Customers" ? 3 : 4} variant={screen === "Customers" ? "customers" : screen === "Dashboard" ? "metrics" : "ledger"} />;
  if (state === "error") return <ErrorMessage message={errorCopy[screen]} onRetry={retry} />;
  if (state === "empty") return <EmptyState title={emptyContent[screen].title} message={emptyContent[screen].message} actionLabel={emptyContent[screen].action} onAction={onAction} />;
  return <LedgerRows screen={screen} rows={screenData[screen]} />;
}

export default function Home() {
  const requestedScreen = new URLSearchParams(window.location.search).get("screen");
  const requestedState = new URLSearchParams(window.location.search).get("state");
  const validScreen = screens.some((item) => item.label === requestedScreen) ? requestedScreen as ScreenKey : "Dashboard";
  const validState = ["data", "loading", "error", "empty"].includes(requestedState ?? "") ? requestedState as DemoState : "loading";
  const [screen, setScreen] = useState<ScreenKey>(validScreen);
  const [state, setState] = useState<DemoState>(validState);
  const [isPinnedState, setIsPinnedState] = useState(Boolean(requestedState));
  const [notice, setNotice] = useState("Loading the current record.");
  const today = useMemo(getWeekday, []);

  useEffect(() => {
    if (state !== "loading" || isPinnedState) return;
    setNotice(`Loading ${screen.toLowerCase()} records.`);
    const timer = window.setTimeout(() => { setState("data"); setNotice(`${screen} records are current.`); }, 1200);
    return () => window.clearTimeout(timer);
  }, [screen, state, isPinnedState]);

  const switchScreen = (next: ScreenKey) => { setScreen(next); setIsPinnedState(false); setState("loading"); };
  const chooseState = (next: DemoState) => { setIsPinnedState(next === "loading"); setState(next); setNotice(`${next[0].toUpperCase()}${next.slice(1)} state displayed for ${screen}.`); };
  const retry = () => { setIsPinnedState(false); setState("loading"); setNotice(`Retrying ${screen.toLowerCase()} request.`); };
  const emptyAction = () => switchScreen(emptyContent[screen].target);

  return (
    <div className="shopdash-shell">
      <aside className="sidebar" aria-label="ShopDash navigation">
        <div className="brand-lockup"><img src="/manus-storage/shopdash-cobalt-receipt-sunburst_e702a364.png" alt="" className="brand-mark" /><span className="wordmark"><strong>Shop</strong>Dash</span></div>
        <div className="nav-kicker">WORKSPACE</div>
        <nav>{screens.map((item) => <NavItem key={item.label} active={screen === item.label} icon={item.icon} label={item.label} onClick={() => switchScreen(item.label)} />)}</nav>
        <div className="sidebar-bottom"><div className="merchant-chip"><span className="merchant-initials">AB</span><span><strong>Arden &amp; Birch</strong><small>Merchant account</small></span></div><button className="help-link" type="button"><CircleHelp size={17} /> Help centre</button></div>
      </aside>

      <main className="main-canvas">
        <header className="topbar"><div className="crumb"><span>ARDEN &amp; BIRCH</span><i /> <span>OPERATIONS</span></div><div className="topbar-actions"><button className="search-button" type="button"><Search size={17} /> Search records <kbd>⌘ K</kbd></button><span className="live-badge"><span /> Systems normal</span></div></header>
        <section className="hero-strip"><div className="hero-text"><p className="eyebrow">{today}</p><h1>{screen}</h1><p>{screens.find((item) => item.label === screen)?.blurb}</p></div><div className="hero-evidence" aria-label="Operational record"><span>REGISTER 081</span><i /> <span>PACKING DESK</span><b>✦</b></div><img src="/manus-storage/shopdash-merchant-desk_b63f72e8.jpg" alt="Merchant packing desk with commerce supplies" /></section>
        <section className="content-wrap"><div className="content-heading"><div className="heading-lockup"><p className="eyebrow">LIVE REGISTER</p><h2>{screen === "Dashboard" ? "Today at a glance" : `${screen} ledger`}</h2></div>{screen === "Products" ? <button className="primary-button header-button" type="button"><PackagePlus size={16} /> Add product</button> : screen === "Orders" ? <button className="secondary-button" type="button">Export register <ArrowRight size={16} /></button> : <span className="record-count">{state === "data" ? `${screenData[screen].length} current entries` : "Awaiting result"}</span>}</div>
          <div className="content-stage"><ContentState screen={screen} state={state} retry={retry} onAction={emptyAction} /></div>
        </section>
      </main>

      <aside className="state-lab" aria-label="Ledger Control controls"><div className="lab-header"><span className="lab-sun">✦</span><div><p className="eyebrow">OPERATIONAL CONTROL</p><h2>Ledger Control</h2></div></div><p className="lab-intro">Inspect the register’s current response without ever losing the screen’s working footprint.</p><div className="lab-divider" /><p className="lab-label">CURRENT REGISTER</p><div className="screen-brief"><Activity size={17} /><span>{screen}</span></div><p className="lab-label">REQUEST OUTCOME</p><div className="state-buttons">{(["data", "loading", "error", "empty"] as DemoState[]).map((item) => <button className={state === item ? "selected" : ""} onClick={() => chooseState(item)} type="button" key={item}><span className={`state-dot ${item}`} />{item === "data" ? "Records available" : item === "loading" ? "Opening register" : item === "error" ? "Connection lost" : "No entries"}</button>)}</div><div className="lab-status"><span className={`state-dot ${state}`} />{notice}</div><div className="lab-note"><Boxes size={18} /><p><strong>One recovery language.</strong> Every register shares the same skeleton, interruption, and next-step patterns.</p></div></aside>
    </div>
  );
}
