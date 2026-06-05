// Gather — Home screen + app orchestration (state, navigation, overlays).

const HERO_PLANS = [
  { id: "dinner", title: "Dinner this weekend?", time: "Flexible time", place: "Downtown",
    image: "../../assets/img/hero-dinner.png", count: "3/4",
    interested: [{ src: AVA(1) }, { src: AVA(2) }, { src: AVA(3) }] },
  { id: "padel", title: "Padel, sometime this week?", time: "Evenings Mon–Thu", place: "Marina",
    image: "../../assets/img/hero-padel.png", count: "6/8",
    interested: [{ src: AVA(1) }, { src: AVA(2) }, { src: AVA(3) }, { src: AVA(4) }, { src: AVA(5) }, { src: AVA(6) }] },
];

const MY_PLANS = [
  { id: "friday-padel", status: "confirmed", badge: "Confirmed", title: "Friday Padel",
    time: "Fri 7:00 PM", place: "Padel Pro",
    people: [{ src: AVA(1) }, { src: AVA(2) }, { initials: "DR", bg: "var(--mint-200)" }, { src: AVA(3) }] },
  { id: "sunset", status: "open", badge: "2 seats open", title: "Desert sunset drive",
    time: "Sat 4:00 PM", place: "Al Qudra",
    people: [{ src: AVA(7) }, { src: AVA(2) }] },
];

const CIRCLES = [
  { id: "padel", name: "Padel regulars", subtitle: "Weekly courts",
    people: [{ src: AVA(1) }, { src: AVA(2) }, { src: AVA(3) }] },
  { id: "brunch", name: "JBR Brunch", subtitle: "Sat morning",
    people: [{ src: AVA(4) }, { src: AVA(5) }, { src: AVA(6) }] },
  { id: "film", name: "Film Nights", subtitle: "Fri",
    people: [{ src: AVA(7) }, { src: AVA(1) }, { src: AVA(3) }] },
];

function HomeScreen({ joined, onJoin, onOpenChat, onSeeAll }) {
  const [heroIdx, setHeroIdx] = React.useState(0);
  const railRef = React.useRef(null);
  const onScroll = () => {
    const el = railRef.current; if (!el) return;
    setHeroIdx(Math.round(el.scrollLeft / (343 + 8)));
  };
  return (
    <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 24,
      paddingBottom: 8 }}>
      <AppHeader name="Vino" />

      {/* Hero invitation rail */}
      <div>
        <div ref={railRef} onScroll={onScroll} className="gx-rail" style={{ display: "flex", gap: 8,
          overflowX: "auto", padding: "0 16px", scrollSnapType: "x mandatory" }}>
          {HERO_PLANS.map((p) => (
            <div key={p.id} style={{ scrollSnapAlign: "start" }}>
              <HeroCard plan={p} joined={!!joined[p.id]} onJoin={() => onJoin(p.id)} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 12 }}>
          {HERO_PLANS.map((_, i) => (
            <div key={i} style={{ width: i === heroIdx ? 18 : 6, height: 6, borderRadius: 3,
              background: i === heroIdx ? "var(--blue-500)" : "var(--ink-08)", transition: "all .2s" }} />
          ))}
        </div>
      </div>

      {/* My plans */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 16px" }}>
        <SectionHeader title="My plans" onSeeAll={() => onSeeAll("plans")} />
        <div style={{ display: "flex", gap: 7 }}>
          {MY_PLANS.map((p) => <PlanCard key={p.id} plan={p} onOpenChat={() => onOpenChat(p)} />)}
        </div>
      </div>

      {/* Your circles */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ padding: "0 16px" }}>
          <SectionHeader title="Your circles" onSeeAll={() => onSeeAll("circles")} />
        </div>
        <div className="gx-rail" style={{ display: "flex", gap: 8, overflowX: "auto", padding: "0 16px" }}>
          {CIRCLES.map((c) => <CircleCard key={c.id} circle={c} />)}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [tab, setTab] = React.useState("home");
  const [joined, setJoined] = React.useState({});
  const [sheet, setSheet] = React.useState(false);
  const [chat, setChat] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 1900); };
  const join = (id) => {
    setJoined((j) => { const n = { ...j, [id]: !j[id] }; flash(n[id] ? "You're in 🎉" : "Left the plan"); return n; });
  };
  const labels = { discover: "Discover", chats: "Chats", you: "You" };

  return (
    <div className="phone">
      <div className="phone-screen">
        <StatusBar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, position: "relative" }}>
          {chat ? (
            <ChatScreen plan={chat} onBack={() => setChat(null)} />
          ) : tab === "home" ? (
            <HomeScreen joined={joined} onJoin={join}
              onOpenChat={(p) => setChat(p)} onSeeAll={() => {}} />
          ) : (
            <StubScreen label={labels[tab]} />
          )}
          <CreateSheet open={sheet} onClose={() => setSheet(false)}
            onCreate={() => { setSheet(false); flash("Plan sent to your circle ✦"); }} />
          {toast && (
            <div className="gx-label" style={{ position: "absolute", left: "50%", bottom: 20,
              transform: "translateX(-50%)", background: "var(--ink-900)", color: "var(--white)",
              padding: "10px 18px", borderRadius: "var(--r-pill)", boxShadow: "var(--shadow-float)",
              whiteSpace: "nowrap", zIndex: 50 }}>{toast}</div>
          )}
        </div>
        {!chat && <TabBar active={tab} onChange={setTab} onAdd={() => setSheet(true)} />}
        <div className="home-indicator" />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
