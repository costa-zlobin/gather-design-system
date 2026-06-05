// Flow 2 — Core tabs: Plans, Plan detail, Create chooser, Chat list, Chat thread, Profile (you / other).

// shared: full-width plan list card
function PlanListCard({ p, dim }) {
  const tones = { Confirmed: "success", "Gaining momentum": "info", "Open seats": "warm" };
  return (
    <div style={{ display: "flex", gap: 12, padding: 12, borderRadius: 20, background: "var(--surface)", opacity: dim ? .62 : 1 }}>
      <div style={{ width: 64, height: 64, borderRadius: 14, flexShrink: 0, background: p.img ? `url(${p.img}) center/cover` : p.grad }} />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 7 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <Body style={{ fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</Body>
          <Badge tone={tones[p.status]} style={{ flexShrink: 0 }}>{p.status}</Badge>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <MetaRow icon={<IconClock />}>{p.time}</MetaRow><MetaRow icon={<IconLocation />}>{p.area}</MetaRow>
        </div>
        <AvatarStack people={p.people} size={24} max={5} overlap={8} />
      </div>
    </div>
  );
}

const PLANS = [
  { title: "Friday Padel", status: "Confirmed", time: "Fri 7:00 PM", area: "Al Quoz", img: IMG("hero-padel.png"),
    people: [{ src: AV(1) }, { src: AV(2) }, { initials: "DR" }, { src: AV(3) }] },
  { title: "Dinner at Reif", status: "Gaining momentum", time: "Sat 8:30 PM", area: "Downtown", img: IMG("hero-dinner.png"),
    people: [{ src: AV(4) }, { src: AV(5) }, { src: AV(6) }] },
  { title: "Desert sunset drive", status: "Open seats", time: "Sun 4:00 PM", area: "Al Qudra",
    grad: "linear-gradient(150deg,#E6B36A,#B5702F)", people: [{ src: AV(7) }, { src: AV(2) }] },
];

// 2.1 Plans tab
function S_PlansTab() {
  return (
    <Phone>
      <div style={{ padding: "6px 20px 14px", display: "flex", flexDirection: "column", gap: 14, flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <ScreenTitle>Your plans</ScreenTitle>
          <div style={{ display: "flex", background: "var(--surface)", border: "1px solid var(--ink-08)", borderRadius: 999, padding: 3 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 999, background: "var(--blue-500)", color: "#fff" }}>
              <IconList size={15} /><span className="gx-badge" style={{ textTransform: "none" }}>List</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", color: "var(--ink-40)" }}>
              <IconCalendar size={15} /><span className="gx-badge" style={{ textTransform: "none" }}>Calendar</span></div>
          </div>
        </div>
      </div>
      <Body_scroll style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Upcoming</Meta>
          {PLANS.map((p, i) => <PlanListCard key={i} p={p} />)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Past</Meta>
          <PlanListCard dim p={{ title: "Saturday hike", status: "Confirmed", time: "Last Sat", area: "Hatta",
            grad: "linear-gradient(150deg,#7BA05B,#3F5E33)", people: [{ src: AV(3) }, { src: AV(1) }, { src: AV(5) }] }} />
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <TabBar active="plans" />
    </Phone>
  );
}

// 2.2 Plan detail
function S_PlanDetail() {
  const att = [{ src: AV(1), n: "Omar" }, { src: AV(2), n: "Sara" }, { src: AV(3), n: "Lena" }, { initials: "DR", n: "Dana" }];
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 300, background: `url(${IMG("hero-padel.png")}) center/cover` }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,var(--white) 2%,rgba(255,255,255,0) 40%),linear-gradient(180deg,rgba(9,23,50,.45),transparent 40%)" }} />
      </div>
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
        <TopBar onLight right={<IconShare size={20} />} />
        <Body_scroll style={{ padding: "150px 20px 0" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Badge tone="success">Confirmed</Badge>
              <ScreenTitle style={{ fontSize: 30 }}>Friday Padel</ScreenTitle>
              <div style={{ display: "flex", gap: 14 }}>
                <MetaRow icon={<IconClock />} size={17}>Fri 7:00 PM</MetaRow><MetaRow icon={<IconLocation />} size={17}>Al Quoz</MetaRow></div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <SectionHeader title="Who's in · 4" />
              <div style={{ display: "flex", gap: 14 }}>
                {att.map((a, i) => <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <Avatar {...a} size={48} /><Meta style={{ color: "var(--ink-900)" }}>{a.n}</Meta></div>)}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", border: "1.5px dashed var(--blue-500)", color: "var(--blue-500)",
                    display: "flex", alignItems: "center", justifyContent: "center" }}><IconAdd size={20} /></div>
                  <Meta style={{ color: "var(--blue-500)" }}>2 seats</Meta></div>
              </div>
            </div>
            {/* venue card */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <SectionHeader title="Venue" />
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid var(--ink-08)" }}>
                <div style={{ height: 96, background: "linear-gradient(135deg,#cfd8e8,#aab8d0)", position: "relative" }}>
                  <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", color: "var(--blue-500)" }}><IconLocation size={26} /></div></div>
                <div style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--surface)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}><Body style={{ fontWeight: 500 }}>Padel Pro · Al Quoz</Body><Meta>Court 3 · booked</Meta></div>
                  <Button variant="surface" size="sm">Map</Button></div>
              </div>
            </div>
            <div style={{ height: 100 }} />
          </div>
        </Body_scroll>
        {/* sticky action bar */}
        <div style={{ flexShrink: 0, display: "flex", gap: 10, padding: "12px 20px", borderTop: "1px solid var(--ink-08)", background: "rgba(255,255,255,.92)", backdropFilter: "blur(10px)" }}>
          <Button variant="whatsapp" style={{ flex: 1 }}><IconWhatsApp size={18} />Share</Button>
          <Button variant="primary" style={{ flex: 1.4 }}><IconMessage size={18} />Open chat</Button>
        </div>
      </div>
    </Phone>
  );
}

// 2.3 Create chooser (modal)
function S_CreateChooser() {
  const Card = ({ icon, title, desc, grad }) => (
    <div className="gx-press" style={{ borderRadius: 22, padding: 20, background: "var(--surface)", border: "1px solid var(--ink-08)",
      display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ width: 50, height: 50, borderRadius: 15, background: grad, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <Title style={{ fontSize: 19 }}>{title}</Title><Body style={{ color: "var(--ink-60)" }}>{desc}</Body></div>
    </div>
  );
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", inset: 0, background: `url(${IMG("hero-dinner.png")}) center/cover`, opacity: .4 }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(9,23,50,.7)" }} />
      <div style={{ flex: 1 }} />
      <div style={{ position: "relative", margin: 10, background: "#fff", borderRadius: 28, padding: "14px 20px 22px", display: "flex", flexDirection: "column", gap: 18, boxShadow: "var(--shadow-float)" }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--ink-08)", margin: "2px auto 0" }} />
        <ScreenTitle style={{ fontSize: 24 }}>What are you starting?</ScreenTitle>
        <Card icon={<IconSpark size={24} />} grad="linear-gradient(150deg,#E8A14B,#C5612A)" title="Nudge"
          desc="Flexible — float an idea and see who's around for it." />
        <Card icon={<IconCalendar size={24} />} grad="linear-gradient(150deg,#377BF6,#2E6AE0)" title="Plan"
          desc="Committed — set the time and lock it in." />
      </div>
    </Phone>
  );
}

// 2.4 Chat list
function S_ChatList() {
  const rows = [
    { title: "Friday Padel", last: "Omar: I've got two spare rackets", time: "7m", unread: true, ppl: [{ src: AV(1) }, { src: AV(2) }] },
    { title: "Dinner at Reif", last: "Sara: booking for 8:30 ✓", time: "1h", unread: true, ppl: [{ src: AV(4) }, { src: AV(5) }, { src: AV(6) }] },
    { title: "Desert sunset drive", last: "You: 2 seats still open", time: "3h", unread: false, ppl: [{ src: AV(7) }, { src: AV(3) }] },
    { title: "JBR Brunch", last: "Lena: same time Saturday?", time: "1d", unread: false, ppl: [{ src: AV(3) }, { src: AV(1) }, { src: AV(2) }] },
  ];
  return (
    <Phone>
      <div style={{ padding: "6px 20px 12px", flexShrink: 0 }}><ScreenTitle>Chats</ScreenTitle></div>
      <Body_scroll style={{ padding: "0 12px" }}>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 8px", borderBottom: "1px solid var(--ink-08)" }}>
            <AvatarStack people={r.ppl} size={44} max={3} overlap={16} />
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
              <Body style={{ fontWeight: 500 }}>{r.title}</Body>
              <Meta style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: r.unread ? "var(--ink-900)" : "var(--ink-60)" }}>{r.last}</Meta>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <Meta style={{ color: "var(--ink-40)" }}>{r.time}</Meta>
              {r.unread && <div style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--blue-500)" }} />}
            </div>
          </div>
        ))}
      </Body_scroll>
      <TabBar active="chats" />
    </Phone>
  );
}

// 2.5 Chat thread (command rail + inline venue/system bubbles)
function S_ChatThread() {
  return (
    <Phone>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 16px 12px", borderBottom: "1px solid var(--ink-08)", flexShrink: 0 }}>
        <IconChevronLeft size={22} />
        <AvatarStack people={[{ src: AV(1) }, { src: AV(2) }, { src: AV(3) }]} size={32} max={3} overlap={11} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Body style={{ fontWeight: 500 }}>Friday Padel</Body><Meta>4 going · Al Quoz</Meta></div>
      </div>
      <Body_scroll style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* system bubble */}
        <div style={{ alignSelf: "center", display: "flex", alignItems: "center", gap: 6, padding: "7px 12px", borderRadius: 999, background: "var(--green-tint)", color: "var(--green-500)" }}>
          <IconCheckCircle size={15} /><span className="gx-meta" style={{ fontWeight: 500 }}>Sara moved the time to 7:00 PM</span></div>
        {/* received */}
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", maxWidth: "82%" }}>
          <Avatar src={AV(1)} size={26} />
          <div style={{ background: "var(--surface)", padding: "10px 14px", borderRadius: "16px 16px 16px 4px" }}><Body>Who's bringing rackets?</Body></div>
        </div>
        {/* venue card bubble */}
        <div style={{ alignSelf: "flex-start", maxWidth: "84%", borderRadius: 16, overflow: "hidden", border: "1px solid var(--ink-08)", background: "#fff" }}>
          <div style={{ height: 80, background: "linear-gradient(135deg,#cfd8e8,#aab8d0)", position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", color: "var(--blue-500)" }}><IconLocation size={22} /></div></div>
          <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 2 }}><Body style={{ fontWeight: 500 }}>Padel Pro · Al Quoz</Body><Meta>Court 3 · 7:00 PM</Meta></div>
        </div>
        {/* sent */}
        <div style={{ alignSelf: "flex-end", maxWidth: "78%", background: "var(--blue-500)", color: "#fff", padding: "10px 14px", borderRadius: "16px 16px 4px 16px" }}>
          <Body style={{ color: "#fff" }}>Perfect, booking court 3 now.</Body></div>
      </Body_scroll>
      {/* command rail + input */}
      <div style={{ flexShrink: 0, borderTop: "1px solid var(--ink-08)", paddingTop: 10 }}>
        <div className="gx-rail" style={{ display: "flex", gap: 8, padding: "0 16px 10px", overflowX: "auto" }}>
          {[["RSVP", <IconCheckCircle size={15} />], ["Split payment", <IconWallet size={15} />], ["Modify plan", <IconEdit size={15} />], ["Venue", <IconLocation size={15} />], ["Share", <IconShare size={15} />]].map(([t, ic], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "8px 13px", borderRadius: 999, background: "var(--surface)", border: "1px solid var(--ink-08)", color: "var(--blue-500)", flexShrink: 0 }}>
              {ic}<span className="gx-meta" style={{ fontWeight: 500, color: "var(--ink-900)" }}>{t}</span></div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "0 16px 14px" }}>
          <div style={{ flex: 1, padding: "12px 16px", borderRadius: 999, background: "var(--surface)", border: "1px solid var(--ink-08)" }}><Meta style={{ color: "var(--ink-40)" }}>Message the group…</Meta></div>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--blue-500)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><IconArrowRight size={20} /></div>
        </div>
      </div>
    </Phone>
  );
}

// 2.6 Profile (yours)
function S_ProfileMine() {
  const Toggle = ({ on }) => (
    <div style={{ width: 42, height: 25, borderRadius: 999, background: on ? "var(--blue-500)" : "var(--ink-08)", padding: 3, display: "flex", justifyContent: on ? "flex-end" : "flex-start" }}>
      <div style={{ width: 19, height: 19, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.2)" }} /></div>
  );
  const Row = ({ label, children, sub }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 14, background: "var(--surface)" }}>
      <div><Body>{label}</Body>{sub && <Meta style={{ display: "block" }}>{sub}</Meta>}</div>{children}</div>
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
        <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "0 20px 20px" }}>
          {/* completeness */}
          <div style={{ padding: 16, borderRadius: 18, background: "var(--blue-tint)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Body style={{ fontWeight: 500 }}>Profile 60% complete</Body><span className="gx-numeric" style={{ color: "var(--blue-500)", fontWeight: 500 }}>3/5</span></div>
            <div style={{ height: 7, borderRadius: 999, background: "rgba(55,123,246,.18)" }}><div style={{ width: "60%", height: "100%", borderRadius: 999, background: "var(--blue-500)" }} /></div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}><IconPlusCircle size={18} style={{ color: "var(--blue-500)" }} /><Meta style={{ color: "var(--ink-900)" }}>Add your university (private)</Meta></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Your activities</Meta>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{["Padel", "Dinner", "Hikes", "Coffee", "Films"].map((a) => <Chip key={a}>{a}</Chip>)}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Your circles</Meta>
            <Row label="Padel regulars" sub="6 members"><AvatarStack people={[{ src: AV(1) }, { src: AV(2) }, { src: AV(3) }]} size={26} max={3} overlap={9} /></Row>
            <Row label="JBR Brunch" sub="9 members"><AvatarStack people={[{ src: AV(4) }, { src: AV(5) }, { src: AV(6) }]} size={26} max={3} overlap={9} /></Row>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Visibility · private by default</Meta>
            <Row label="University"><Toggle on={false} /></Row>
            <Row label="Profession"><Toggle on={false} /></Row>
            <Row label="Home city"><Toggle on /></Row>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Settings</Meta>
            <Row label="Notifications"><IconChevronRight size={18} style={{ color: "var(--ink-40)" }} /></Row>
            <Row label="Blocked people"><IconChevronRight size={18} style={{ color: "var(--ink-40)" }} /></Row>
            <Row label="Sign out"><IconChevronRight size={18} style={{ color: "var(--ink-40)" }} /></Row>
          </div>
        </div>
      </Body_scroll>
      <TabBar active="you" />
    </Phone>
  );
}

// 2.7 Profile (other person, group-scoped)
function S_ProfileOther() {
  return (
    <Phone>
      <TopBar right={<IconClose size={18} />} leading="back" />
      <Body_scroll style={{ padding: "8px 20px 24px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Avatar src={AV(2)} size={92} />
          <ScreenTitle style={{ fontSize: 24 }}>Sara K.</ScreenTitle>
          {/* connecting chip — never naked */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 13px", borderRadius: 999, background: "var(--blue-tint)", color: "var(--blue-500)" }}>
            <IconUsers size={15} /><span className="gx-meta" style={{ fontWeight: 500 }}>You're both in Friday Padel</span></div>
          <Body style={{ color: "var(--ink-60)", marginTop: 2 }}>4 things in common</Body>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Activities</Meta>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{["Padel", "Dinner", "Films", "Coffee"].map((a) => <Chip key={a}>{a}</Chip>)}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Shared circles</Meta>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 14, background: "var(--surface)" }}>
              <div><Body>Padel regulars</Body><Meta style={{ display: "block" }}>6 members</Meta></div>
              <AvatarStack people={[{ src: AV(1) }, { src: AV(3) }, { src: AV(2) }]} size={26} max={3} overlap={9} /></div>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: "var(--surface)", display: "flex", gap: 10, alignItems: "center" }}>
            <IconShield size={20} style={{ color: "var(--ink-40)" }} />
            <Meta>Background details stay private. You can only reach Sara through Friday Padel's chat.</Meta>
          </div>
        </div>
      </Body_scroll>
    </Phone>
  );
}

Object.assign(window, { PlanListCard, S_PlansTab, S_PlanDetail, S_CreateChooser, S_ChatList, S_ChatThread, S_ProfileMine, S_ProfileOther });
