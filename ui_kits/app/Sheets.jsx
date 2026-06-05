// Gather — overlay screens: Create-plan bottom sheet + Chat view.

// Bottom sheet for composing a new plan.
function CreateSheet({ open, onClose, onCreate }) {
  const [title, setTitle] = React.useState("");
  const cats = ["Sports", "Food", "Drinks", "Outdoors", "Culture", "Chill"];
  const [cat, setCat] = React.useState("Sports");
  React.useEffect(() => { if (open) { setTitle(""); setCat("Sports"); } }, [open]);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 40, pointerEvents: open ? "auto" : "none" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0,
        background: "rgba(9,23,50,.35)", opacity: open ? 1 : 0, transition: "opacity .25s ease" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--white)",
        borderRadius: "28px 28px 0 0", padding: "12px 20px 28px",
        transform: open ? "translateY(0)" : "translateY(110%)",
        transition: "transform .32s cubic-bezier(.32,.72,0,1)",
        display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--ink-08)",
          margin: "0 auto" }} />
        <span className="gx-title" style={{ color: "var(--ink-900)" }}>Start a plan</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span className="gx-meta" style={{ color: "var(--ink-60)" }}>What's the idea?</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus
            placeholder="Padel, sometime this week?" className="gx-body" style={{
            padding: "14px 16px", borderRadius: "var(--r-button)", border: "1px solid var(--ink-08)",
            background: "var(--surface)", color: "var(--ink-900)", fontFamily: "var(--font-ui)",
            outline: "none", width: "100%", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span className="gx-meta" style={{ color: "var(--ink-60)" }}>Vibe</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {cats.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}
          </div>
        </div>
        <Button variant="primary" full onClick={() => onCreate?.({ title: title || "Padel, sometime this week?", cat })}>
          Send to your circle
        </Button>
      </div>
    </div>
  );
}

// Simple chat thread for an existing plan.
function ChatScreen({ plan, onBack }) {
  const msgs = [
    { from: "them", who: "Sara",  src: AVA(2), text: "Who's bringing the rackets? 🎾" },
    { from: "them", who: "Omar",  src: AVA(1), text: "I've got two spare, all good." },
    { from: "me",   text: "Perfect — booking the court for 7." },
    { from: "them", who: "Lena",  src: AVA(3), text: "Yes! See you all there." },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 16px 16px",
        borderBottom: "1px solid var(--ink-08)" }}>
        <button onClick={onBack} className="gx-press" style={{ background: "none", border: "none",
          cursor: "pointer", color: "var(--ink-900)", display: "flex", padding: 4 }}>
          <IconChevronLeft size={22} />
        </button>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span className="gx-title" style={{ color: "var(--ink-900)" }}>{plan.title}</span>
          <span className="gx-meta" style={{ color: "var(--ink-60)" }}>{plan.time} · {plan.place}</span>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex",
        flexDirection: "column", gap: 12 }}>
        {msgs.map((m, i) => m.from === "me" ? (
          <div key={i} style={{ alignSelf: "flex-end", maxWidth: "76%", background: "var(--blue-500)",
            color: "var(--white)", padding: "10px 14px", borderRadius: "18px 18px 4px 18px" }}>
            <span className="gx-body">{m.text}</span>
          </div>
        ) : (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-end", maxWidth: "82%" }}>
            <Avatar src={m.src} size={28} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span className="gx-badge" style={{ textTransform: "none", color: "var(--ink-40)",
                marginLeft: 4 }}>{m.who}</span>
              <div style={{ background: "var(--surface)", color: "var(--ink-900)", padding: "10px 14px",
                borderRadius: "18px 18px 18px 4px" }}><span className="gx-body">{m.text}</span></div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 16px 16px",
        borderTop: "1px solid var(--ink-08)" }}>
        <div className="gx-body" style={{ flex: 1, padding: "12px 16px", borderRadius: "var(--r-button)",
          background: "var(--surface)", color: "var(--ink-40)" }}>Message the group…</div>
        <button className="gx-press" style={{ width: 44, height: 44, borderRadius: "var(--r-fab)",
          background: "var(--blue-500)", color: "var(--white)", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

// Lightweight placeholder for tabs that are out of scope (only Home is in the source frame).
function StubScreen({ label }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 12, color: "var(--ink-40)", padding: 40, textAlign: "center" }}>
      <div style={{ width: 56, height: 56, borderRadius: 18, background: "var(--surface)",
        display: "flex", alignItems: "center", justifyContent: "center", color: "var(--blue-500)" }}>
        <IconCalendar size={26} />
      </div>
      <span className="gx-title" style={{ color: "var(--ink-900)" }}>{label}</span>
      <span className="gx-meta" style={{ maxWidth: 220 }}>
        Not part of the captured frame — shown as a placeholder in this kit.</span>
    </div>
  );
}

Object.assign(window, { CreateSheet, ChatScreen, StubScreen });
