// Gather flows — phone shell + shared primitives. Reuses tokens from colors_and_type.css.
const IMG = (p) => `../assets/img/${p}`;
const AV = (n) => IMG(`avatar-${n}.jpg`);

// ---- Phone frame: a 375×812 device screen for a design-canvas artboard ----
function Phone({ children, dark = false, bg = "var(--white)", pad = true, statusDark = false }) {
  return (
    <div style={{ width: 375, height: 812, background: bg, position: "relative",
      overflow: "hidden", display: "flex", flexDirection: "column",
      fontFamily: "var(--font-ui)", color: "var(--ink-900)" }}>
      <StatusBar onDark={statusDark} />
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
      <HomeIndicator dark={statusDark} />
    </div>
  );
}
function StatusBar({ onDark = false }) {
  const c = onDark ? "#fff" : "var(--ink-900)";
  const dim = onDark ? "rgba(255,255,255,.5)" : "rgba(9,23,50,.35)";
  return (
    <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 22px 0 28px", zIndex: 5 }}>
      <span style={{ fontWeight: 600, fontSize: 15, color: c, letterSpacing: ".2px" }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="17" height="11" viewBox="0 0 18 11" fill={c}><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="6" rx="1"/><rect x="10" y="2.5" width="3" height="8.5" rx="1"/><rect x="15" y="0" width="3" height="11" rx="1"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill={c}><path d="M8 2.2c2.3 0 4.4.9 6 2.3l-1.3 1.6A7 7 0 0 0 8 4.4 7 7 0 0 0 3.3 6.1L2 4.5A9 9 0 0 1 8 2.2Z"/><path d="M8 5.6c1.3 0 2.5.5 3.4 1.3l-1.3 1.6A3.5 3.5 0 0 0 8 7.7c-.8 0-1.5.3-2.1.8L4.6 6.9A5.2 5.2 0 0 1 8 5.6Z"/><path d="M8 9c.6 0 1.1.2 1.5.6L8 11 6.5 9.6A2.2 2.2 0 0 1 8 9Z"/></svg>
        <div style={{ display: "flex", alignItems: "center", gap: 1 }}>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: `1px solid ${dim}`, padding: 1.5, boxSizing: "border-box" }}>
            <div style={{ width: "78%", height: "100%", borderRadius: 1.5, background: c }} /></div>
          <div style={{ width: 1.5, height: 4, borderRadius: 1, background: dim }} />
        </div>
      </div>
    </div>
  );
}
function HomeIndicator({ dark = false }) {
  return <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)",
    width: 134, height: 5, borderRadius: 3, background: dark ? "#fff" : "var(--ink-900)", opacity: .9, zIndex: 6 }} />;
}

// ---- Text helpers ----
const ScreenTitle = ({ children, style }) => <h1 className="gx-screen-title" style={{ margin: 0, color: "var(--ink-900)", ...style }}>{children}</h1>;
const Title = ({ children, style }) => <span className="gx-title" style={{ color: "var(--ink-900)", ...style }}>{children}</span>;
const Body = ({ children, style }) => <span className="gx-body" style={{ color: "var(--ink-900)", ...style }}>{children}</span>;
const Meta = ({ children, style }) => <span className="gx-meta" style={{ color: "var(--ink-60)", ...style }}>{children}</span>;

// ---- Avatar + stack ----
function Avatar({ src, initials, size = 28, ring = false, bg = "var(--mint-200)", style }) {
  const base = { width: size, height: size, borderRadius: "50%", flexShrink: 0, boxSizing: "border-box",
    border: ring ? "2px solid var(--white)" : "none", backgroundSize: "cover", backgroundPosition: "center", ...style };
  if (src) return <div style={{ ...base, backgroundImage: `url(${src})` }} />;
  return <div style={{ ...base, background: bg, display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 500, fontSize: size * 0.4, color: "var(--ink-60)", letterSpacing: "-0.5px" }}>{initials}</div>;
}
function AvatarStack({ people = [], size = 28, ring = true, max = 6, overlap = 9 }) {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {shown.map((p, i) => <div key={i} style={{ marginLeft: i === 0 ? 0 : -overlap, zIndex: i }}><Avatar {...p} size={size} ring={ring} /></div>)}
      {extra > 0 && <div style={{ marginLeft: -overlap, zIndex: 99, width: size, height: size, borderRadius: "50%",
        border: "2px solid var(--white)", background: "var(--surface)", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: size * 0.34, fontWeight: 500, color: "var(--ink-60)" }}>+{extra}</div>}
    </div>
  );
}

// ---- Badge ----
function Badge({ tone = "info", children, style }) {
  const tones = {
    success: { color: "var(--green-500)", background: "var(--green-tint)" },
    info: { color: "var(--blue-500)", background: "var(--blue-tint)" },
    warm: { color: "#C6731E", background: "rgba(217,131,42,.10)" },
    neutral: { color: "var(--ink-60)", background: "var(--ink-08)" },
  };
  return <span className="gx-badge" style={{ display: "inline-flex", alignItems: "center", gap: 4,
    borderRadius: "var(--r-pill)", padding: "4px 9px", textTransform: "uppercase", letterSpacing: ".2px",
    ...tones[tone], ...style }}>{children}</span>;
}

// ---- Buttons ----
function Button({ variant = "primary", full = false, size = "md", onClick, children, style, disabled }) {
  const variants = {
    primary: { background: "var(--blue-500)", color: "#fff", border: "1px solid transparent" },
    outline: { background: "transparent", color: "var(--blue-500)", border: "1px solid var(--blue-500)" },
    ghost: { background: "var(--blue-tint)", color: "var(--blue-500)", border: "1px solid transparent" },
    surface: { background: "var(--surface)", color: "var(--ink-900)", border: "1px solid var(--ink-08)" },
    whatsapp: { background: "#25D366", color: "#fff", border: "1px solid transparent" },
  };
  const pads = { md: "13px 18px", lg: "15px 20px", sm: "9px 14px" };
  return <button className="gx-label gx-press" onClick={onClick} disabled={disabled} style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7, whiteSpace: "nowrap",
    width: full ? "100%" : "auto", padding: pads[size], borderRadius: "var(--r-button)", cursor: "pointer",
    fontFamily: "var(--font-ui)", fontSize: size === "lg" ? 15 : 14, opacity: disabled ? 0.4 : 1,
    boxSizing: "border-box", ...variants[variant], ...style }}>{children}</button>;
}
// Full-pill button (spec: full-pill chips/buttons)
function PillButton({ active, onClick, children, icon, style }) {
  return <button className="gx-label gx-press" onClick={onClick} style={{
    display: "inline-flex", alignItems: "center", gap: 6, padding: "11px 18px", borderRadius: 999, cursor: "pointer",
    fontFamily: "var(--font-ui)", fontWeight: 500, fontSize: 14, whiteSpace: "nowrap", boxSizing: "border-box",
    background: active ? "var(--blue-500)" : "var(--surface)", color: active ? "#fff" : "var(--ink-900)",
    border: "1px solid " + (active ? "var(--blue-500)" : "var(--ink-08)"), ...style }}>{icon}{children}</button>;
}
function Chip({ active, onClick, children, style }) {
  return <button className="gx-meta gx-press" onClick={onClick} style={{
    padding: "8px 14px", borderRadius: 999, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "var(--font-ui)",
    fontWeight: 500, background: active ? "var(--blue-500)" : "var(--surface)", color: active ? "#fff" : "var(--ink-60)",
    border: "1px solid " + (active ? "var(--blue-500)" : "var(--ink-08)"), ...style }}>{children}</button>;
}

// ---- Field ----
function Field({ label, value, placeholder, mono, suffix, prefix, style }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7, width: "100%" }}>
      {label && <Meta style={{ paddingLeft: 2 }}>{label}</Meta>}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 16px", borderRadius: "var(--r-button)",
        border: "1px solid var(--ink-08)", background: "var(--surface)", boxSizing: "border-box", ...style }}>
        {prefix}
        <span style={{ flex: 1, fontFamily: mono ? "var(--font-numeric)" : "var(--font-ui)", fontSize: 15,
          letterSpacing: "-0.5px", color: value ? "var(--ink-900)" : "var(--ink-40)" }}>{value || placeholder}</span>
        {suffix}
      </div>
    </div>
  );
}

// ---- Meta row (icon + text) ----
function MetaRow({ icon, children, color = "var(--ink-60)", gap = 5, size = 16 }) {
  return <span style={{ display: "inline-flex", alignItems: "center", gap, color, minWidth: 0 }}>
    <span style={{ color, display: "flex", flexShrink: 0 }}>{React.cloneElement(icon, { size })}</span>
    <span className="gx-meta" style={{ whiteSpace: "nowrap", color }}>{children}</span></span>;
}

// ---- Section header ----
function SectionHeader({ title, action, onAction }) {
  return <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    <Title style={{ whiteSpace: "nowrap" }}>{title}</Title>
    {action && <button onClick={onAction} className="gx-press" style={{ display: "inline-flex", alignItems: "center",
      gap: 2, cursor: "pointer", background: "none", border: "none", padding: 0, color: "var(--blue-500)", flexShrink: 0 }}>
      <span className="gx-label" style={{ whiteSpace: "nowrap" }}>{action}</span><IconChevronRight size={16} /></button>}
  </div>;
}

// ---- Tab bar (floating, center FAB) ----
function TabBar({ active = "home" }) {
  const items = [
    { key: "home", label: "Home", Icon: IconHome },
    { key: "plans", label: "Plans", Icon: IconCalendar },
    { key: "chats", label: "Chats", Icon: IconMessage },
    { key: "you", label: "You", Icon: IconProfile },
  ];
  const Item = ({ item }) => {
    const on = active === item.key;
    return <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 52,
      color: on ? "var(--blue-500)" : "var(--ink-40)" }}>
      <item.Icon size={22} />
      <span className="gx-badge" style={{ textTransform: "none", letterSpacing: "-0.5px", color: "inherit" }}>{item.label}</span>
    </div>;
  };
  return <div style={{ flexShrink: 0, padding: "0 16px 8px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 22px",
      borderRadius: "var(--r-button)", background: "var(--blue-tint)", backdropFilter: "blur(20px)" }}>
      <Item item={items[0]} /><Item item={items[1]} />
      <div style={{ width: 46, height: 46, borderRadius: "var(--r-fab)", background: "var(--blue-500)", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconAdd size={24} /></div>
      <Item item={items[2]} /><Item item={items[3]} />
    </div>
  </div>;
}

// ---- Momentum bar (nudge progress) ----
function MomentumBar({ value, total, label }) {
  const pct = Math.min(100, Math.round((value / total) * 100));
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <Meta style={{ color: "var(--ink-60)" }}>{label || "Momentum"}</Meta>
      <span className="gx-numeric" style={{ fontSize: 12, color: "var(--blue-500)", fontWeight: 500 }}>{value}/{total} in</span>
    </div>
    <div style={{ height: 7, borderRadius: 999, background: "var(--ink-08)", overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", borderRadius: 999, background: "var(--blue-500)" }} /></div>
  </div>;
}

// ---- Scroll body helper (a screen's scrolling content area) ----
function Body_scroll({ children, style }) {
  return <div className="gx-rail" style={{ flex: 1, minHeight: 0, overflowY: "auto", ...style }}>{children}</div>;
}

// ---- Top bar (back + title) ----
function TopBar({ title, onLight, right, leading = "back" }) {
  const c = onLight ? "#fff" : "var(--ink-900)";
  return <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 16px 10px",
    flexShrink: 0 }}>
    <div style={{ width: 36, height: 36, borderRadius: 10, background: onLight ? "rgba(255,255,255,.18)" : "var(--surface)",
      display: "flex", alignItems: "center", justifyContent: "center", color: c, backdropFilter: onLight ? "blur(8px)" : "none" }}>
      {leading === "back" ? <IconChevronLeft size={22} /> : <IconClose size={18} />}
    </div>
    {title && <Title style={{ color: c }}>{title}</Title>}
    <div style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", color: c }}>{right}</div>
  </div>;
}

Object.assign(window, {
  IMG, AV, Phone, StatusBar, HomeIndicator, ScreenTitle, Title, Body, Meta,
  Avatar, AvatarStack, Badge, Button, PillButton, Chip, Field, MetaRow, SectionHeader,
  TabBar, MomentumBar, Body_scroll, TopBar,
});
