// Gather — card components.

// Hero invitation card: full-bleed photo + bottom scrim + title + meta + CTA + interested avatars
function HeroCard({ plan, joined, onJoin }) {
  return (
    <div style={{ position: "relative", width: 343, height: 208, borderRadius: "var(--r-hero)",
      overflow: "hidden", flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: 0, background: `url(${plan.image}) center/cover` }} />
      <div style={{ position: "absolute", inset: 0, background: "var(--scrim)" }} />
      {/* interested avatars, top-right */}
      <div style={{ position: "absolute", top: 24, right: 24, display: "flex",
        flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <AvatarStack people={plan.interested} size={24} ring />
        <span className="gx-numeric" style={{ fontSize: 12, color: "var(--on-image-60)" }}>
          {plan.count} interested</span>
      </div>
      {/* content */}
      <div style={{ position: "absolute", left: 24, right: 24, bottom: 24, display: "flex",
        flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="gx-display" style={{ color: "var(--on-image)", maxWidth: 282 }}>
            {plan.title}</span>
          <div style={{ display: "flex", gap: 8 }}>
            <MetaRow icon={<IconClock size={16} />} color="var(--on-image-60)">{plan.time}</MetaRow>
            <MetaRow icon={<IconLocation size={16} />} color="var(--on-image-60)">{plan.place}</MetaRow>
          </div>
        </div>
        <Button variant="primary" onClick={onJoin} style={{ width: 161 }}>
          {joined ? <><IconCheck size={16} /> You're in</> : "I'm in"}
        </Button>
      </div>
    </div>
  );
}

// "My plans" card — status badge, title, meta, avatar stack, Open chat
function PlanCard({ plan, onOpenChat }) {
  return (
    <div style={{ width: 168, boxSizing: "border-box", padding: 16, borderRadius: "var(--r-card)",
      background: "var(--surface)", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Badge tone={plan.status === "confirmed" ? "success" : "info"}>{plan.badge}</Badge>
        <span className="gx-body" style={{ color: "var(--ink-900)" }}>{plan.title}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <MetaRow icon={<IconClock size={16} />}>{plan.time}</MetaRow>
        <MetaRow icon={<IconLocation size={16} />}>{plan.place}</MetaRow>
      </div>
      <AvatarStack people={plan.people} size={28} ring />
      <Button variant="outline" full onClick={onOpenChat}>Open chat</Button>
    </div>
  );
}

// "Your circles" card — name, subtitle, avatar stack
function CircleCard({ circle, onClick }) {
  return (
    <button onClick={onClick} className="gx-press" style={{ width: 232, boxSizing: "border-box",
      padding: 16, borderRadius: "var(--r-card)", background: "var(--surface)", border: "none",
      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: 12, textAlign: "left" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span className="gx-body" style={{ color: "var(--ink-900)" }}>{circle.name}</span>
        <span className="gx-meta" style={{ color: "var(--ink-60)" }}>{circle.subtitle}</span>
      </div>
      <AvatarStack people={circle.people} size={24} ring max={3} />
    </button>
  );
}

Object.assign(window, { HeroCard, PlanCard, CircleCard });
