// Flow extras — screens that live inside other flows: Starter ideas (Flow 3 · Create),
// Who's interested (Flow 4 · Nudge), Invite friends + People you may know (Flow 6 ·
// Sharing & growth), Calendar view (Flow 2 · Plans tab). Friendlier cold-start paths
// for a brand-new user with an empty network.
const NOISE8 = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

// 8.1 Invite friends — the core cold-start growth action
function S_InviteFriends() {
  const contacts = [
    { n: "Hana A.", a: AV(4), on_app: false }, { n: "Tariq B.", a: AV(7), on_app: false },
    { n: "Noor S.", a: null, on_app: false }, { n: "Faisal R.", a: AV(5), on_app: false },
    { n: "Layla M.", a: null, on_app: false },
  ];
  return (
    <Phone>
      <TopBar title="Invite friends" />
      <Body_scroll style={{ padding: "8px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <ScreenTitle style={{ fontSize: 24 }}>Gather is better with your people</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>It only works with friends you actually know — invite a few to get going.</Body>
        </div>
        {/* share link card */}
        <div style={{ padding: 16, borderRadius: 20, background: "linear-gradient(150deg,#377BF6,#2E6AE0)", color: "#fff", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE8, opacity: .06 }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 4 }}>
            <Body style={{ color: "#fff", fontWeight: 500 }}>Share your invite link</Body>
            <Meta style={{ color: "rgba(255,255,255,.8)" }}>gather.ae/join/vino</Meta>
          </div>
          <div style={{ position: "relative", display: "flex", gap: 10 }}>
            <Button variant="whatsapp" style={{ flex: 1 }}><IconWhatsApp size={18} />WhatsApp</Button>
            <Button variant="surface" style={{ flex: 1, background: "#fff", border: "1px solid transparent" }}><IconShare size={17} />Copy link</Button>
          </div>
        </div>
        {/* contacts to invite */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>From your contacts</Meta>
          {contacts.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 4px" }}>
              <Avatar src={c.a} initials={c.n.split(" ").map((x) => x[0]).join("")} size={42} />
              <Body style={{ flex: 1, fontWeight: 500 }}>{c.n}</Body>
              <Button variant={i === 0 ? "ghost" : "outline"} size="sm">{i === 0 ? "Invited" : "Invite"}</Button>
            </div>
          ))}
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
    </Phone>
  );
}

// 8.2 Starter plan ideas — prefilled templates lower the "blank page" barrier
function S_StarterIdeas() {
  const ideas = [
    { t: "Coffee soon?", s: "Flexible · this week", g: "linear-gradient(150deg,#B98A5E,#6E4426)", tag: "Easy start" },
    { t: "Padel on Saturday", s: "Sat morning · Al Quoz", img: IMG("hero-padel.png"), tag: "Popular" },
    { t: "Dinner this Friday", s: "Fri 8 PM · Downtown", img: IMG("hero-dinner.png"), tag: "Popular" },
    { t: "Desert sunset drive", s: "Weekend · Al Qudra", g: "linear-gradient(150deg,#E6B36A,#B5702F)", tag: "Adventurous" },
    { t: "Morning hike", s: "Sat 6 AM · Hatta", g: "linear-gradient(150deg,#7BA05B,#3F5E33)", tag: "Active" },
  ];
  return (
    <Phone>
      <TopBar title="Start a plan" leading="close" right={<span />} />
      <div style={{ padding: "4px 20px 14px", flexShrink: 0, display: "flex", flexDirection: "column", gap: 6 }}>
        <ScreenTitle style={{ fontSize: 24 }}>Not sure where to start?</ScreenTitle>
        <Body style={{ color: "var(--ink-60)" }}>Tap an idea — we'll prefill it, you just pick who.</Body>
      </div>
      <Body_scroll style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {ideas.map((p, i) => (
          <div key={i} className="gx-press" style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 16, background: "var(--surface)", border: "1px solid var(--ink-08)" }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, flexShrink: 0, background: p.img ? `url(${p.img}) center/cover` : p.g }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Body style={{ fontWeight: 500 }}>{p.t}</Body>
                <span className="gx-badge" style={{ color: "var(--blue-500)", background: "var(--blue-tint)", padding: "2px 7px", borderRadius: 999, textTransform: "none" }}>{p.tag}</span></div>
              <Meta style={{ display: "block", marginTop: 2 }}>{p.s}</Meta></div>
            <IconChevronRight size={18} style={{ color: "var(--ink-40)" }} />
          </div>
        ))}
        <div style={{ height: 10 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="outline" size="lg" full>Build my own instead</Button></div>
    </Phone>
  );
}

// 8.3 People you may know — follow suggestions from contacts/FoF
function S_PeopleYouKnow() {
  const ppl = [
    { n: "Sara K.", a: AV(2), sub: "In your contacts", on: true },
    { n: "Omar H.", a: AV(1), sub: "Friends with Sara", on: false },
    { n: "Lena M.", a: AV(3), sub: "In your contacts", on: false },
    { n: "Yousef A.", a: AV(5), sub: "Plays padel nearby", on: false },
    { n: "Mariam T.", a: AV(6), sub: "Friends with Omar", on: false },
  ];
  return (
    <Phone>
      <TopBar title="People you may know" />
      <Body_scroll style={{ padding: "8px 20px 0", display: "flex", flexDirection: "column", gap: 16 }}>
        <Body style={{ color: "var(--ink-60)" }}>Follow people you know so their plans show up on your home.</Body>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ppl.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 4px" }}>
              <Avatar src={p.a} size={46} />
              <div style={{ flex: 1, minWidth: 0 }}><Body style={{ fontWeight: 500 }}>{p.n}</Body><Meta style={{ display: "block" }}>{p.sub}</Meta></div>
              <Button variant={p.on ? "ghost" : "primary"} size="sm">{p.on ? "Following" : <><IconAdd size={15} />Follow</>}</Button>
            </div>
          ))}
        </div>
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Follow all · 5</Button></div>
    </Phone>
  );
}

// 8.4 Calendar view (Plans tab, calendar mode)
function S_CalendarView() {
  const planDays = { 6: "confirmed", 13: "confirmed", 14: "open", 21: "momentum", 27: "confirmed" };
  const dot = { confirmed: "var(--green-500)", open: "#C6731E", momentum: "var(--blue-500)" };
  const days = []; for (let i = 0; i < 30; i++) days.push(i + 1);
  const lead = 6; // June 2026 starts ~Mon
  return (
    <Phone>
      <div style={{ padding: "6px 20px 14px", display: "flex", flexDirection: "column", gap: 14, flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ScreenTitle>Your plans</ScreenTitle>
          <div style={{ display: "flex", background: "var(--surface)", border: "1px solid var(--ink-08)", borderRadius: 999, padding: 3 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", color: "var(--ink-40)" }}>
              <IconList size={15} /><span className="gx-badge" style={{ textTransform: "none" }}>List</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 999, background: "var(--blue-500)", color: "#fff" }}>
              <IconCalendar size={15} /><span className="gx-badge" style={{ textTransform: "none" }}>Calendar</span></div>
          </div>
        </div>
      </div>
      <Body_scroll style={{ padding: "0 20px" }}>
        {/* month header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Title>June 2026</Title>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink-60)" }}><IconChevronLeft size={16} /></div>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink-60)" }}><IconChevronRight size={16} /></div>
          </div>
        </div>
        {/* weekday header */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 6 }}>
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i} style={{ textAlign: "center" }}><span className="gx-badge" style={{ color: "var(--ink-40)", textTransform: "none" }}>{d}</span></div>)}
        </div>
        {/* day grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
          {Array.from({ length: lead }).map((_, i) => <div key={"l" + i} />)}
          {days.map((d) => {
            const status = planDays[d]; const sel = d === 14;
            return (
              <div key={d} style={{ aspectRatio: "1/1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3,
                borderRadius: 12, background: sel ? "var(--blue-500)" : "transparent" }}>
                <span style={{ fontFamily: "var(--font-numeric)", fontSize: 13, color: sel ? "#fff" : (status ? "var(--ink-900)" : "var(--ink-40)"), fontWeight: status ? 500 : 400 }}>{d}</span>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: status ? (sel ? "#fff" : dot[status]) : "transparent" }} />
              </div>
            );
          })}
        </div>
        {/* selected day plans */}
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Sun, 14 June</Meta>
          <PlanListCard p={{ title: "Friday Padel", status: "Confirmed", time: "7:00 PM", area: "Al Quoz", img: IMG("hero-padel.png"),
            people: [{ src: AV(1) }, { src: AV(2) }, { src: AV(3) }] }} />
          <PlanListCard p={{ title: "Desert sunset drive", status: "Open seats", time: "4:00 PM", area: "Al Qudra",
            grad: "linear-gradient(150deg,#E6B36A,#B5702F)", people: [{ src: AV(7) }, { src: AV(5) }] }} />
        </div>
        <div style={{ height: 10 }} />
      </Body_scroll>
      <TabBar active="plans" />
    </Phone>
  );
}

// 8.5 Who's interested (group-scoped list — from a nudge / open plan)
function InterestedRow({ src, name, common, sharedWith, status }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 16, background: "var(--surface)", border: "1px solid var(--ink-08)" }}>
      <Avatar src={src} size={46} />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <Body style={{ fontWeight: 500 }}>{name}</Body>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--ink-60)" }}>
          <IconUsers size={13} style={{ color: "var(--ink-40)" }} /><span className="gx-meta" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sharedWith}</span></span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
        <span className="gx-numeric" style={{ fontSize: 11, color: "var(--blue-500)", fontWeight: 500 }}>{common} in common</span>
        {status === "in" ? <Badge tone="success"><IconCheck size={11} />In</Badge> : <Badge tone="info">Interested</Badge>}
      </div>
    </div>
  );
}
function S_WhoInterested() {
  return (
    <Phone>
      <TopBar title="Who's interested" />
      <Body_scroll style={{ padding: "6px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* plan stays visible — group is always the unit */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 16, background: "var(--blue-tint)" }}>
          <div style={{ width: 50, height: 50, borderRadius: 13, background: `url(${IMG("hero-dinner.png")}) center/cover` }} />
          <div style={{ flex: 1 }}>
            <Body style={{ fontWeight: 500 }}>Dinner this week?</Body>
            <div style={{ display: "flex", gap: 10, marginTop: 3 }}><MetaRow icon={<IconClock />}>This week · eve</MetaRow><MetaRow icon={<IconLocation />}>Downtown</MetaRow></div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>In · 3</Meta>
          <InterestedRow src={AV(1)} name="Omar" common="6" sharedWith="Your friend" status="in" />
          <InterestedRow src={AV(4)} name="Yara" common="4" sharedWith="Padel regulars circle" status="in" />
          <InterestedRow src={AV(6)} name="Mariam" common="3" sharedWith="Friends with Omar" status="in" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Maybe · 2</Meta>
          <InterestedRow src={AV(5)} name="Yousef" common="5" sharedWith="Friends with Omar" status="maybe" />
          <InterestedRow src={AV(7)} name="Karim" common="2" sharedWith="In your contacts" status="maybe" />
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <div style={{ flexShrink: 0, display: "flex", gap: 10, padding: "12px 20px 16px", borderTop: "1px solid var(--ink-08)" }}>
        <Button variant="surface" style={{ flex: 1 }}>Pass</Button>
        <Button variant="primary" style={{ flex: 1.5 }}><IconCheck size={17} />I'm in too</Button>
      </div>
    </Phone>
  );
}

Object.assign(window, { S_InviteFriends, S_StarterIdeas, S_PeopleYouKnow, S_CalendarView, S_WhoInterested });
