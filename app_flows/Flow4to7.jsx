// Phase 2 — Flow 4 (Nudge momentum), Flow 5 (Circles), Flow 6 (Sharing/growth), Flow 7 (Empty states).
const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

// ---------- Flow 4 · Nudge momentum ----------
// 4.1 Nudge active
function S_NudgeActive() {
  const interested = [{ src: AV(1) }, { src: AV(4) }, { src: AV(6) }];
  return (
    <Phone>
      <TopBar title="Nudge" right={<IconShare size={20} />} />
      <Body_scroll style={{ padding: "6px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* nudge card with momentum */}
        <div style={{ borderRadius: 22, overflow: "hidden", border: "1px solid var(--ink-08)" }}>
          <div style={{ height: 150, background: `url(${IMG("hero-dinner.png")}) center/cover`, position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(9,23,50,.55),transparent)" }} />
            <div style={{ position: "absolute", left: 16, top: 16, display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 11px",
              borderRadius: 999, background: "rgba(232,161,75,.92)", color: "#fff" }}>
              <IconSpark size={14} /><span className="gx-badge" style={{ textTransform: "uppercase" }}>Nudge</span></div>
            <span className="gx-screen-title" style={{ position: "absolute", left: 16, bottom: 12, color: "#fff", fontSize: 22 }}>Dinner this week?</span>
          </div>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14, background: "var(--surface)" }}>
            <div style={{ display: "flex", gap: 14 }}><MetaRow icon={<IconClock />}>This week · evenings</MetaRow><MetaRow icon={<IconLocation />}>Downtown</MetaRow></div>
            <MomentumBar value={3} total={4} label="Almost a plan" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <AvatarStack people={interested} size={30} max={4} overlap={9} />
              <Meta>1 more to lock it in</Meta></div>
          </div>
        </div>
        {/* who's interested — group-scoped list */}
        <button className="gx-press" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
          padding: "14px 16px", borderRadius: 16, background: "var(--blue-tint)", border: "1px solid transparent", cursor: "pointer" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--blue-500)" }}>
            <IconUsers size={18} /><span className="gx-label">Tap to see who's interested</span></span>
          <IconChevronRight size={18} style={{ color: "var(--blue-500)" }} />
        </button>
        <div style={{ height: 6 }} />
      </Body_scroll>
      <div style={{ flexShrink: 0, display: "flex", gap: 10, padding: "12px 20px 16px", borderTop: "1px solid var(--ink-08)" }}>
        <Button variant="surface" style={{ flex: 1 }}>Pass</Button>
        <Button variant="primary" style={{ flex: 1.5 }}><IconCheck size={17} />I'm in</Button>
      </div>
    </Phone>
  );
}

// 4.2 Threshold hit (celebration → converts to plan)
function S_ThresholdHit() {
  const ppl = [{ src: AV(1), n: "Omar" }, { src: AV(4), n: "Yara" }, { src: AV(6), n: "Mariam" }, { src: AV("vino"), n: "You" }];
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#C5612A,#7A2F1E)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE, opacity: .06 }} />
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", padding: "0 24px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "rgba(255,255,255,.16)", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)" }}><IconSpark size={36} /></div>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 8 }}>
            <ScreenTitle style={{ color: "#fff", fontSize: 30 }}>Your nudge is now a plan</ScreenTitle>
            <Body style={{ color: "rgba(255,255,255,.78)" }}>4 people are in for Dinner this week — we picked Thursday, 8:00 PM.</Body>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 4 }}>
            {ppl.map((p, i) => <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <Avatar {...p} size={46} style={{ border: "2px solid rgba(255,255,255,.3)" }} />
              <span className="gx-meta" style={{ color: "rgba(255,255,255,.85)" }}>{p.n}</span></div>)}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 18 }}>
          <Button variant="surface" size="lg" full style={{ background: "#fff", border: "1px solid transparent" }}>View the plan</Button>
          <Button size="lg" full style={{ background: "rgba(255,255,255,.14)", color: "#fff", border: "1px solid transparent" }}><IconMessage size={18} />Open chat</Button>
        </div>
      </div>
    </Phone>
  );
}

// ---------- Flow 5 · Circles ----------
// 5.1 Circle detail
function S_CircleDetail() {
  const members = [{ src: AV(1) }, { src: AV(2) }, { src: AV(3) }, { initials: "DR" }, { src: AV(5) }, { src: AV(6) }];
  const Tab = ({ on, children }) => (
    <div style={{ padding: "9px 0", flex: 1, textAlign: "center", borderBottom: "2px solid " + (on ? "var(--blue-500)" : "transparent") }}>
      <span className="gx-label" style={{ color: on ? "var(--ink-900)" : "var(--ink-40)" }}>{children}</span></div>
  );
  return (
    <Phone>
      <TopBar right={<IconSettings size={20} />} />
      <Body_scroll>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "6px 20px 18px" }}>
          <div style={{ width: 72, height: 72, borderRadius: 22, background: "linear-gradient(150deg,#E8A14B,#C5612A)", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center" }}><IconUsers size={32} /></div>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 6 }}>
            <ScreenTitle style={{ fontSize: 24 }}>Padel regulars</ScreenTitle>
            <AvatarStack people={members} size={28} max={6} overlap={9} />
          </div>
          <Button variant="primary"><IconAdd size={17} />Start a plan with this circle</Button>
        </div>
        <div style={{ display: "flex", padding: "0 20px", borderBottom: "1px solid var(--ink-08)" }}>
          <Tab on>Plans</Tab><Tab>Members</Tab><Tab>Activities</Tab>
        </div>
        <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          <PlanListCard p={{ title: "Friday Padel", status: "Confirmed", time: "Fri 7:00 PM", area: "Al Quoz", img: IMG("hero-padel.png"),
            people: [{ src: AV(1) }, { src: AV(2) }, { src: AV(3) }] }} />
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)", marginTop: 6 }}>Past</Meta>
          <PlanListCard dim p={{ title: "Sunday doubles", status: "Confirmed", time: "Last Sun", area: "Al Quoz",
            grad: "linear-gradient(150deg,#E8A14B,#C5612A)", people: [{ src: AV(5) }, { src: AV(6) }, { initials: "DR" }] }} />
        </div>
      </Body_scroll>
    </Phone>
  );
}

// 5.2 Create circle
function S_CreateCircle() {
  const contacts = [{ n: "Sara K.", a: AV(2), on: true }, { n: "Omar H.", a: AV(1), on: true }, { n: "Lena M.", a: AV(3), on: false }, { n: "Dana R.", a: null, on: false }];
  return (
    <Phone>
      <TopBar title="New circle" leading="close" right={<Meta style={{ color: "var(--blue-500)", fontWeight: 500 }}>Create</Meta>} />
      <Body_scroll style={{ padding: "8px 20px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "var(--surface)", border: "1px dashed var(--ink-40)",
            color: "var(--ink-40)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconCamera size={24} /></div>
          <div style={{ flex: 1 }}><Field placeholder="Circle name" value="JBR Brunch" /></div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 12, background: "var(--surface)" }}>
          <IconShield size={17} style={{ color: "var(--ink-40)" }} /><Meta>Invite-only · circles never appear in public discovery.</Meta>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Add members</Meta>
          {contacts.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 4px" }}>
              <Avatar src={c.a} initials={c.n.split(" ").map((x) => x[0]).join("")} size={42} />
              <Body style={{ flex: 1, fontWeight: 500 }}>{c.n}</Body>
              <div style={{ width: 24, height: 24, borderRadius: "50%", border: "1.5px solid " + (c.on ? "var(--blue-500)" : "var(--ink-08)"),
                background: c.on ? "var(--blue-500)" : "transparent", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {c.on && <IconCheck size={14} />}</div>
            </div>
          ))}
        </div>
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Create circle · 2 members</Button></div>
    </Phone>
  );
}

// ---------- Flow 6 · Sharing / growth ----------
// 6.1 Share to WhatsApp sheet
function S_ShareSheet() {
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", inset: 0, background: `url(${IMG("hero-padel.png")}) center/cover`, opacity: .4 }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(9,23,50,.7)" }} />
      <div style={{ flex: 1 }} />
      <div style={{ position: "relative", margin: 10, background: "#fff", borderRadius: 28, padding: "14px 20px 22px", display: "flex", flexDirection: "column", gap: 16, boxShadow: "var(--shadow-float)" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--ink-08)", margin: "2px auto 0" }} />
        <ScreenTitle style={{ fontSize: 22 }}>Share to WhatsApp</ScreenTitle>
        {/* pre-filled message preview */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Meta style={{ fontWeight: 500, color: "var(--ink-40)", textTransform: "uppercase", letterSpacing: ".4px" }}>Message preview</Meta>
          <div style={{ padding: 14, borderRadius: 16, background: "var(--surface)", border: "1px solid var(--ink-08)", position: "relative" }}>
            <Body style={{ color: "var(--ink-900)", lineHeight: "21px" }}>
              Vino is putting together <b>Padel</b> Fri 7:00 PM in <b>Al Quoz</b>. 2 seats open — join here:</Body>
            <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 6, color: "var(--blue-500)" }}>
              <IconLocation size={15} /><span className="gx-meta" style={{ fontWeight: 500 }}>gather.ae/p/friday-padel</span></div>
            <div style={{ position: "absolute", top: 12, right: 12, color: "var(--ink-40)" }}><IconEdit size={17} /></div>
          </div>
        </div>
        <Button variant="whatsapp" size="lg" full><IconWhatsApp size={19} />Send via WhatsApp</Button>
        <Meta style={{ textAlign: "center", color: "var(--ink-40)" }}>Anyone with the link can request a seat — you approve.</Meta>
      </div>
    </Phone>
  );
}

// 6.2 Friend-of-friend opt-in
function S_FoFOptIn() {
  return (
    <Phone>
      <TopBar title="Reach" />
      <Body_scroll style={{ padding: "8px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <ScreenTitle style={{ fontSize: 24 }}>Who can see this plan?</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>Gather never shows your plans to strangers — only people connected through you.</Body>
        </div>
        {/* network diagram */}
        <div style={{ position: "relative", height: 190, borderRadius: 20, background: "var(--surface)", border: "1px solid var(--ink-08)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <Avatar src={AV("vino")} size={52} ring /><span className="gx-badge" style={{ textTransform: "none", color: "var(--ink-60)" }}>You</span></div>
          {[[34, 26], [300, 30], [40, 130], [305, 132]].map(([l, t], i) => (
            <div key={i} style={{ position: "absolute", left: l, top: t }}><Avatar src={AV([1, 2, 3, 4][i])} size={32} ring /></div>
          ))}
          {[[120, 14], [240, 14], [120, 150], [240, 150]].map(([l, t], i) => (
            <div key={i} style={{ position: "absolute", left: l, top: t, opacity: .55 }}><Avatar src={AV([5, 6, 7, 1][i])} size={24} ring /></div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[["Friends", "People you follow", true, "solid"], ["Friends of friends", "1 hop — ~38 people", true, "dim"], ["Anyone with the link", "Off — only via WhatsApp share", false, "off"]].map(([t, s, on, k], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 14px", borderRadius: 14,
              background: on ? "var(--blue-tint)" : "var(--surface)", border: "1px solid " + (on ? "transparent" : "var(--ink-08)") }}>
              <div><Body style={{ fontWeight: 500 }}>{t}</Body><Meta style={{ display: "block" }}>{s}</Meta></div>
              <div style={{ width: 46, height: 27, borderRadius: 999, background: on ? "var(--blue-500)" : "var(--ink-08)", padding: 3, display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}>
                <div style={{ width: 21, height: 21, borderRadius: "50%", background: "#fff" }} /></div>
            </div>
          ))}
        </div>
        <div style={{ height: 6 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Done</Button></div>
    </Phone>
  );
}

// 6.3 Post-event prompt (morning after)
function S_PostEvent() {
  const met = [{ n: "Yousef", a: AV(5) }, { n: "Mariam", a: AV(6) }, { n: "Karim", a: AV(7) }];
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", inset: 0, background: `url(${IMG("hero-dinner.png")}) center/cover`, opacity: .42 }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(9,23,50,.7)" }} />
      <div style={{ flex: 1 }} />
      <div style={{ position: "relative", margin: 10, background: "#fff", borderRadius: 28, padding: "24px 20px 20px", display: "flex", flexDirection: "column", gap: 16, boxShadow: "var(--shadow-float)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <ScreenTitle style={{ fontSize: 24 }}>You met 3 new people</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>Friday Padel was a good one. Want to follow them?</Body>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {met.map((m, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 4px" }}>
              <Avatar src={m.a} size={44} />
              <Body style={{ flex: 1, fontWeight: 500 }}>{m.n}</Body>
              <Button variant="outline" size="sm"><IconAdd size={15} />Follow</Button>
            </div>
          ))}
        </div>
        <Button variant="primary" size="lg" full>Follow all</Button>
        <Meta style={{ textAlign: "center", color: "var(--ink-40)" }}>Skip</Meta>
      </div>
    </Phone>
  );
}

// ---------- Flow 7 · Empty states (friendly cold-start) ----------
// Home empty = a real getting-started surface, not a dead end. Multiple paths
// for a brand-new user whose network is empty.
function StartTask({ icon, title, sub, cta, done, accent }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, borderRadius: 16,
      background: done ? "var(--green-tint)" : "var(--surface)", border: "1px solid " + (done ? "transparent" : "var(--ink-08)") }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
        background: done ? "var(--green-500)" : (accent || "var(--blue-tint)"), color: done ? "#fff" : "var(--blue-500)" }}>
        {done ? <IconCheck size={20} /> : icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Body style={{ fontWeight: 500, textDecoration: done ? "none" : "none", color: done ? "var(--ink-60)" : "var(--ink-900)" }}>{title}</Body>
        <Meta style={{ display: "block" }}>{sub}</Meta></div>
      {!done && <Button variant="ghost" size="sm">{cta}</Button>}
    </div>
  );
}
function S_EmptyHome() {
  return (
    <Phone>
      <div style={{ padding: "8px 16px 0", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <Avatar src={AV("vino")} size={32} /><Title>Welcome to Gather, Vino!</Title>
      </div>
      <Body_scroll style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: 22 }}>
        {/* warm intro */}
        <div style={{ padding: "18px", borderRadius: 20, background: "linear-gradient(150deg,#377BF6,#2E6AE0)", color: "#fff", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE, opacity: .06 }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 6 }}>
            <ScreenTitle style={{ color: "#fff", fontSize: 22 }}>Let's get your first plan going</ScreenTitle>
            <Body style={{ color: "rgba(255,255,255,.85)" }}>Three quick steps — takes about a minute. Nobody sees you until you start something.</Body>
          </div>
        </div>
        {/* getting-started checklist */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Get started</Meta>
            <span className="gx-numeric" style={{ fontSize: 12, color: "var(--blue-500)", fontWeight: 500 }}>1 / 3 done</span>
          </div>
          <StartTask done icon={<IconUsers size={20} />} title="Set up your profile" sub="Looking good!" />
          <StartTask icon={<IconContacts size={20} />} title="Invite a few friends" sub="Gather works best with your people" cta="Invite" />
          <StartTask icon={<IconAdd size={20} />} title="Float your first idea" sub="Even a loose “coffee soon?” counts" cta="Start" />
        </div>
        {/* starter ideas — one-tap */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Popular this week · tap to start</Meta>
          <div className="gx-rail" style={{ display: "flex", gap: 10, overflowX: "auto" }}>
            {[["Coffee", "linear-gradient(150deg,#B98A5E,#6E4426)"], ["Padel", null, IMG("hero-padel.png")], ["Dinner", null, IMG("hero-dinner.png")], ["Hike", "linear-gradient(150deg,#7BA05B,#3F5E33)"]].map(([n, g, img], i) => (
              <div key={i} style={{ width: 116, flexShrink: 0, borderRadius: 16, overflow: "hidden", position: "relative", height: 92 }}>
                <div style={{ position: "absolute", inset: 0, background: img ? `url(${img}) center/cover` : g }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,.55),transparent 60%)" }} />
                <span className="gx-label" style={{ position: "absolute", left: 11, bottom: 9, color: "#fff" }}>{n}</span>
                <div style={{ position: "absolute", top: 8, right: 8, width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,.9)", color: "var(--blue-500)", display: "flex", alignItems: "center", justifyContent: "center" }}><IconAdd size={14} /></div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <TabBar active="home" />
    </Phone>
  );
}
function S_EmptyPlans() {
  const ideas = [
    { t: "Coffee catch-up", s: "This week · near you", g: "linear-gradient(150deg,#B98A5E,#6E4426)" },
    { t: "Padel on Saturday", s: "Sat morning · Al Quoz", img: IMG("hero-padel.png") },
    { t: "Dinner on Friday", s: "Fri night · Downtown", img: IMG("hero-dinner.png") },
  ];
  return (
    <Phone>
      <div style={{ padding: "6px 20px 0", flexShrink: 0 }}><ScreenTitle>Your plans</ScreenTitle></div>
      <Body_scroll style={{ padding: "16px 20px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center", padding: "8px 16px" }}>
          <div style={{ width: 76, height: 76, borderRadius: 24, background: "var(--blue-tint)", color: "var(--blue-500)", display: "flex", alignItems: "center", justifyContent: "center" }}><IconCalendar size={34} /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Title style={{ fontSize: 19 }}>No plans yet — let's fix that</Title>
            <Body style={{ color: "var(--ink-60)" }}>Pick a ready-made idea below, or start from scratch.</Body></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Start in one tap</Meta>
          {ideas.map((p, i) => (
            <div key={i} className="gx-press" style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 16, background: "var(--surface)", border: "1px solid var(--ink-08)" }}>
              <div style={{ width: 52, height: 52, borderRadius: 13, flexShrink: 0, background: p.img ? `url(${p.img}) center/cover` : p.g }} />
              <div style={{ flex: 1 }}><Body style={{ fontWeight: 500 }}>{p.t}</Body><Meta style={{ display: "block" }}>{p.s}</Meta></div>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "var(--blue-500)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><IconAdd size={18} /></div>
            </div>
          ))}
        </div>
        <Button variant="outline" size="lg" full>Start from scratch</Button>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <TabBar active="plans" />
    </Phone>
  );
}
function S_EmptyChat() {
  return (
    <Phone>
      <div style={{ padding: "6px 20px 0", flexShrink: 0 }}><ScreenTitle>Chats</ScreenTitle></div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, padding: "0 32px", textAlign: "center" }}>
        <div style={{ width: 88, height: 88, borderRadius: 28, background: "var(--blue-tint)", color: "var(--blue-500)", display: "flex", alignItems: "center", justifyContent: "center" }}><IconMessage size={38} /></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Title style={{ fontSize: 19 }}>Your group chats live here</Title>
          <Body style={{ color: "var(--ink-60)" }}>Every thread is a plan with your group — never a 1:1 with a stranger. Start a plan and the chat opens itself.</Body></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 280 }}>
          <Button variant="primary" size="lg" full><IconAdd size={18} />Start a plan</Button>
          <Button variant="surface" size="lg" full><IconContacts size={18} />Invite friends first</Button>
        </div>
      </div>
      <TabBar active="chats" />
    </Phone>
  );
}
// 7.4 Profile completeness 30% — prompt cards
function S_ProfileLow() {
  const Prompt = ({ icon, label }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, borderRadius: 16, background: "var(--surface)", border: "1px solid var(--ink-08)" }}>
      <div style={{ width: 38, height: 38, borderRadius: 11, background: "var(--blue-tint)", color: "var(--blue-500)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <Body style={{ flex: 1 }}>{label}</Body>
      <Button variant="ghost" size="sm">Add</Button>
    </div>
  );
  return (
    <Phone>
      <Body_scroll>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "8px 20px 18px" }}>
          <div style={{ position: "relative" }}>
            <Avatar src={AV("vino")} size={84} />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: "50%", background: "var(--blue-500)", color: "#fff", border: "2.5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}><IconCamera size={14} /></div>
          </div>
          <ScreenTitle style={{ fontSize: 24 }}>Vino</ScreenTitle>
        </div>
        <div style={{ padding: "0 20px 20px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ padding: 16, borderRadius: 18, background: "var(--blue-tint)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Body style={{ fontWeight: 500 }}>Profile 30% complete</Body><span className="gx-numeric" style={{ color: "var(--blue-500)", fontWeight: 500 }}>1/5</span></div>
            <div style={{ height: 7, borderRadius: 999, background: "rgba(55,123,246,.18)" }}><div style={{ width: "30%", height: "100%", borderRadius: 999, background: "var(--blue-500)" }} /></div>
            <Meta style={{ color: "var(--ink-900)" }}>A fuller profile means better matches for your open seats.</Meta>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Finish your profile</Meta>
            <Prompt icon={<IconPlusCircle size={19} />} label="Add your university (private)" />
            <Prompt icon={<IconUsers size={19} />} label="Pick 3+ activities" />
            <Prompt icon={<IconCamera size={18} />} label="Add a second photo" />
          </div>
        </div>
      </Body_scroll>
      <TabBar active="you" />
    </Phone>
  );
}

Object.assign(window, {
  S_NudgeActive, S_ThresholdHit, S_CircleDetail, S_CreateCircle,
  S_ShareSheet, S_FoFOptIn, S_PostEvent, S_EmptyHome, S_EmptyPlans, S_EmptyChat, S_ProfileLow,
});
