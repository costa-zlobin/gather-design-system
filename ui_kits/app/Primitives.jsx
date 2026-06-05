// Gather — shared UI primitives. Inline styles reference CSS vars from colors_and_type.css.
const AVA = (n) => `../../assets/img/avatar-${n}.jpg`;

// ---- Avatar ---------------------------------------------------------------
function Avatar({ src, initials, size = 24, ring = false, bg = "var(--mint-200)" }) {
  const base = {
    width: size, height: size, borderRadius: "50%", flexShrink: 0,
    boxSizing: "border-box",
    border: ring ? "1.5px solid var(--white)" : "none",
    backgroundSize: "cover", backgroundPosition: "center",
  };
  if (src) return <div style={{ ...base, backgroundImage: `url(${src})` }} />;
  return (
    <div style={{ ...base, background: bg, display: "flex", alignItems: "center",
      justifyContent: "center", fontFamily: "var(--font-ui)", fontWeight: 500,
      fontSize: size * 0.42, color: "var(--ink-60)", letterSpacing: "-0.5px" }}>
      {initials}
    </div>
  );
}

// ---- AvatarStack (overlapping, -8 offset) ---------------------------------
function AvatarStack({ people = [], size = 24, ring = false, max = 6 }) {
  const shown = people.slice(0, max);
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {shown.map((p, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -8, zIndex: i }}>
          <Avatar {...p} size={size} ring={ring} />
        </div>
      ))}
    </div>
  );
}

// ---- Badge (status pill) --------------------------------------------------
function Badge({ tone = "info", children }) {
  const tones = {
    success: { color: "var(--green-500)", background: "var(--green-tint)" },
    info:    { color: "var(--blue-500)",  background: "var(--blue-tint)"  },
  };
  return (
    <span className="gx-badge" style={{
      display: "inline-flex", alignItems: "center", borderRadius: "var(--r-pill)",
      padding: "4px 8px", textTransform: "uppercase", letterSpacing: "0.2px",
      ...tones[tone],
    }}>{children}</span>
  );
}

// ---- Button ---------------------------------------------------------------
function Button({ variant = "primary", full = false, onClick, children, style }) {
  const variants = {
    primary: { background: "var(--blue-500)", color: "var(--white)", border: "1px solid transparent" },
    outline: { background: "transparent", color: "var(--blue-500)", border: "1px solid var(--blue-500)" },
    onImage: { background: "var(--blue-500)", color: "var(--white)", border: "1px solid transparent" },
    ghost:   { background: "var(--blue-tint)", color: "var(--blue-500)", border: "1px solid transparent" },
  };
  return (
    <button className="gx-label gx-press" onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
      width: full ? "100%" : "auto", padding: "12px 16px", borderRadius: "var(--r-button)",
      cursor: "pointer", fontFamily: "var(--font-ui)", whiteSpace: "nowrap", ...variants[variant], ...style,
    }}>{children}</button>
  );
}

// ---- Chip (soft rounded selectable) ---------------------------------------
function Chip({ active, onClick, children }) {
  return (
    <button className="gx-meta gx-press" onClick={onClick} style={{
      padding: "8px 14px", borderRadius: "var(--r-pill)", cursor: "pointer",
      whiteSpace: "nowrap", fontFamily: "var(--font-ui)", fontWeight: 500,
      background: active ? "var(--blue-500)" : "var(--surface)",
      color: active ? "var(--white)" : "var(--ink-60)",
      border: "1px solid " + (active ? "var(--blue-500)" : "transparent"),
    }}>{children}</button>
  );
}

// ---- SectionHeader (title + See all >) ------------------------------------
function SectionHeader({ title, onSeeAll }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span className="gx-title" style={{ color: "var(--ink-900)", whiteSpace: "nowrap" }}>{title}</span>
      {onSeeAll && (
        <button onClick={onSeeAll} className="gx-press" style={{
          display: "inline-flex", alignItems: "center", gap: 2, cursor: "pointer", flexShrink: 0,
          background: "none", border: "none", padding: 0, color: "var(--blue-500)" }}>
          <span className="gx-label" style={{ whiteSpace: "nowrap" }}>See all</span>
          <IconChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

// ---- MetaRow (icon + text, muted) -----------------------------------------
function MetaRow({ icon, children, color = "var(--ink-60)", gap = 4 }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap, color, minWidth: 0 }}>
      <span style={{ color, display: "flex", flexShrink: 0 }}>{icon}</span>
      <span className="gx-meta" style={{ whiteSpace: "nowrap" }}>{children}</span>
    </span>
  );
}

Object.assign(window, { AVA, Avatar, AvatarStack, Badge, Button, Chip, SectionHeader, MetaRow });
