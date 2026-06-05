// iOS status bar (light mode — dark glyphs on white), 375-wide.
function StatusBar() {
  return (
    <div style={{ height: 44, display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 24px 0 30px", flexShrink: 0 }}>
      <span style={{ fontFamily: "var(--font-ui)", fontWeight: 600, fontSize: 15,
        color: "var(--ink-900)", letterSpacing: "0.2px" }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* signal */}
        <svg width="18" height="11" viewBox="0 0 18 11" fill="var(--ink-900)">
          <rect x="0" y="7" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="6" rx="1"/>
          <rect x="10" y="2.5" width="3" height="8.5" rx="1"/><rect x="15" y="0" width="3" height="11" rx="1"/>
        </svg>
        {/* wifi */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill="var(--ink-900)">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.3l-1.3 1.6A7 7 0 0 0 8 4.4 7 7 0 0 0 3.3 6.1L2 4.5A9 9 0 0 1 8 2.2Z"/>
          <path d="M8 5.6c1.3 0 2.5.5 3.4 1.3l-1.3 1.6A3.5 3.5 0 0 0 8 7.7c-.8 0-1.5.3-2.1.8L4.6 6.9A5.2 5.2 0 0 1 8 5.6Z"/>
          <path d="M8 9c.6 0 1.1.2 1.5.6L8 11 6.5 9.6A2.2 2.2 0 0 1 8 9Z"/>
        </svg>
        {/* battery */}
        <div style={{ display: "flex", alignItems: "center", gap: 1 }}>
          <div style={{ width: 22, height: 11, borderRadius: 3, border: "1px solid rgba(9,23,50,.35)",
            padding: 1.5, boxSizing: "border-box" }}>
            <div style={{ width: "75%", height: "100%", borderRadius: 1.5, background: "var(--ink-900)" }} />
          </div>
          <div style={{ width: 1.5, height: 4, borderRadius: 1, background: "rgba(9,23,50,.35)" }} />
        </div>
      </div>
    </div>
  );
}

// Floating bottom tab bar — Home / Discover / + / Chats / You
function TabBar({ active = "home", onChange, onAdd }) {
  const items = [
    { key: "home",     label: "Home",     Icon: IconHome },
    { key: "discover", label: "Discover", Icon: IconSearch },
    { key: "chats",    label: "Chats",    Icon: IconMessage },
    { key: "you",      label: "You",      Icon: IconProfile },
  ];
  const Item = ({ item }) => {
    const on = active === item.key;
    return (
      <button onClick={() => onChange?.(item.key)} className="gx-press" style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        background: "none", border: "none", cursor: "pointer", width: 52,
        color: on ? "var(--blue-500)" : "var(--ink-40)" }}>
        <item.Icon size={22} />
        <span className="gx-badge" style={{ textTransform: "none", letterSpacing: "-0.5px",
          color: on ? "var(--blue-500)" : "var(--ink-40)" }}>{item.label}</span>
      </button>
    );
  };
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "8px 24px", margin: "0 16px 12px", borderRadius: "var(--r-button)",
      background: "var(--blue-tint)", backdropFilter: "blur(20px)" }}>
      <Item item={items[0]} />
      <Item item={items[1]} />
      <button onClick={onAdd} className="gx-press" aria-label="Create plan" style={{
        width: 44, height: 44, borderRadius: "var(--r-fab)", background: "var(--blue-500)",
        color: "var(--white)", border: "none", cursor: "pointer", display: "flex",
        alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <IconAdd size={22} />
      </button>
      <Item item={items[2]} />
      <Item item={items[3]} />
    </div>
  );
}

// Top app header — avatar + greeting + bell + search
function AppHeader({ name = "Vino", onSearch, onBell }) {
  const IconBtn = ({ children, onClick }) => (
    <button onClick={onClick} className="gx-press" style={{
      width: 32, height: 32, borderRadius: "var(--r-icon)", background: "var(--surface)",
      border: "none", cursor: "pointer", display: "flex", alignItems: "center",
      justifyContent: "center", color: "var(--ink-60)" }}>{children}</button>
  );
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "8px 16px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar src={AVA("vino")} size={32} />
        <span className="gx-title" style={{ color: "var(--ink-900)" }}>Good evening, {name}!</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <IconBtn onClick={onBell}><IconBell size={16} /></IconBtn>
        <IconBtn onClick={onSearch}><IconSearch size={16} /></IconBtn>
      </div>
    </div>
  );
}

Object.assign(window, { StatusBar, TabBar, AppHeader });
