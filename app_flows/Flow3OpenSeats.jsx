// Flow 3 — Create plan / hybrid group / open seats (the differentiator).

function Stepper({ n, of = 5 }) {
  return <div style={{ display: "flex", gap: 6 }}>
    {Array.from({ length: of }).map((_, i) => <div key={i} style={{ height: 4, flex: 1, borderRadius: 999,
      background: i < n ? "var(--blue-500)" : "var(--ink-08)" }} />)}</div>;
}

// 3.1 Plan composer
function S_PlanComposer() {
  return (
    <Phone>
      <TopBar title="New plan" leading="close" right={<span />} />
      <div style={{ padding: "2px 20px 14px", flexShrink: 0 }}><Stepper n={2} /></div>
      <Body_scroll style={{ padding: "6px 20px 0", display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <ScreenTitle style={{ fontSize: 24 }}>When &amp; where?</ScreenTitle>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 16, background: "var(--surface)" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `url(${IMG("hero-padel.png")}) center/cover` }} />
            <div style={{ flex: 1 }}><Meta>Activity</Meta><Body style={{ fontWeight: 500, display: "block" }}>Padel</Body></div>
            <Button variant="surface" size="sm">Change</Button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>When</Meta>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <PillButton active>Tonight</PillButton><PillButton>Tomorrow eve</PillButton><PillButton>Sat morning</PillButton>
            <PillButton icon={<IconCalendar size={15} />}>Pick date</PillButton>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 2 }}>
            <Field value="Fri, 14 Jun" prefix={<IconCalendar size={17} style={{ color: "var(--ink-40)" }} />} />
            <Field value="7:00 PM" mono prefix={<IconClock size={17} style={{ color: "var(--ink-40)" }} />} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Area</Meta>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Al Quoz", "Downtown", "JBR", "Marina", "DIFC", "Al Qudra"].map((a, i) => <Chip key={a} active={i === 0}>{a}</Chip>)}
          </div>
        </div>
        <div style={{ height: 10 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Next · Invite friends</Button></div>
    </Phone>
  );
}

// 3.2 Nudge composer
function S_NudgeComposer() {
  return (
    <Phone>
      <TopBar title="New nudge" leading="close" right={<span />} />
      <div style={{ padding: "2px 20px 14px", flexShrink: 0 }}><Stepper n={2} of={4} /></div>
      <Body_scroll style={{ padding: "6px 20px 0", display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: "linear-gradient(150deg,#E8A14B,#C5612A)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><IconSpark size={19} /></div>
          <ScreenTitle style={{ fontSize: 24 }}>Float the idea</ScreenTitle>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 16, background: "var(--surface)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `url(${IMG("hero-dinner.png")}) center/cover` }} />
          <div style={{ flex: 1 }}><Meta>Activity</Meta><Body style={{ fontWeight: 500, display: "block" }}>Dinner</Body></div>
          <Button variant="surface" size="sm">Change</Button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Time window · flexible</Meta>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <PillButton active>This week — evenings</PillButton><PillButton>This weekend</PillButton><PillButton>Next week</PillButton>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Area</Meta>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{["Downtown", "DIFC", "JBR", "Marina"].map((a, i) => <Chip key={a} active={i === 0}>{a}</Chip>)}</div>
        </div>
        {/* threshold */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 16, borderRadius: 18, background: "var(--blue-tint)" }}>
          <Body style={{ fontWeight: 500 }}>Convert to a real plan when…</Body>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 10, background: "#fff", color: "var(--blue-500)" }}><IconChevronLeft size={16} /></div>
            <span className="gx-numeric" style={{ fontSize: 28, color: "var(--ink-900)" }}>4</span>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 10, background: "#fff", color: "var(--blue-500)" }}><IconChevronRight size={16} /></div>
            <Meta style={{ flex: 1 }}>people are in</Meta>
          </div>
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Next · Invite friends</Button></div>
    </Phone>
  );
}

// 3.3 Review + open-seats toggle
function S_Review() {
  const [/* visual only */] = [];
  return (
    <Phone>
      <TopBar title="Review" />
      <Body_scroll style={{ padding: "8px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* summary card */}
        <div style={{ borderRadius: 22, overflow: "hidden", border: "1px solid var(--ink-08)" }}>
          <div style={{ height: 130, background: `url(${IMG("hero-padel.png")}) center/cover`, position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(9,23,50,.5),transparent)" }} />
            <span className="gx-screen-title" style={{ position: "absolute", left: 16, bottom: 12, color: "#fff", fontSize: 22 }}>Friday Padel</span>
          </div>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)" }}>
            <div style={{ display: "flex", gap: 14 }}><MetaRow icon={<IconClock />}>Fri 7:00 PM</MetaRow><MetaRow icon={<IconLocation />}>Al Quoz</MetaRow></div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <AvatarStack people={[{ src: AV(1) }, { src: AV(2) }, { initials: "DR" }]} size={30} max={4} overlap={9} />
              <Meta>3 friends invited</Meta></div>
          </div>
        </div>
        {/* open seats toggle */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: 16, borderRadius: 18, border: "1.5px solid var(--blue-500)", background: "var(--blue-tint)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <Body style={{ fontWeight: 500 }}>Open remaining seats</Body>
              <Meta>Let Gather match compatible people through your friends &amp; circles.</Meta></div>
            <div style={{ width: 46, height: 27, borderRadius: 999, background: "var(--blue-500)", padding: 3, display: "flex", justifyContent: "flex-end" }}>
              <div style={{ width: 21, height: 21, borderRadius: "50%", background: "#fff" }} /></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 12, background: "rgba(255,255,255,.7)" }}>
            <IconUsers size={17} style={{ color: "var(--blue-500)" }} /><Meta style={{ color: "var(--ink-900)" }}>~12 compatible people in your network</Meta></div>
          {/* friends of friends */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <MetaRow icon={<IconShare />} color="var(--ink-60)">Open to friends of friends</MetaRow>
            <div style={{ width: 46, height: 27, borderRadius: 999, background: "var(--ink-08)", padding: 3 }}>
              <div style={{ width: 21, height: 21, borderRadius: "50%", background: "#fff" }} /></div>
          </div>
        </div>
        <div style={{ height: 8 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Create plan</Button></div>
    </Phone>
  );
}

// 3.4 Open-seats fill view — the defining screen
function Seat({ kind, src, initials }) {
  if (kind === "filled") return <Avatar src={src} initials={initials} size={46} ring />;
  if (kind === "candidate") return (
    <div style={{ position: "relative" }}>
      <Avatar src={src} size={46} ring style={{ outline: "2px solid var(--blue-500)", outlineOffset: 1 }} />
      <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", background: "var(--blue-500)", color: "#fff", borderRadius: 999, padding: "1px 6px", border: "1.5px solid #fff" }}>
        <span style={{ fontSize: 8, fontWeight: 600, letterSpacing: ".2px", textTransform: "uppercase", fontFamily: "var(--font-ui)" }}>Match</span></div>
    </div>
  );
  return <div style={{ width: 46, height: 46, borderRadius: "50%", border: "1.5px dashed var(--ink-40)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink-40)" }}><IconAdd size={18} /></div>;
}
function CandidateStrip({ src, name, common, sharedWith, sharedIcon }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 14, borderRadius: 18, background: "var(--surface)", border: "1px solid var(--ink-08)" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar src={src} size={48} />
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          <Body style={{ fontWeight: 500 }}>{name}</Body>
          <span className="gx-numeric" style={{ fontSize: 12, color: "var(--blue-500)", fontWeight: 500 }}>{common} things in common</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", borderRadius: 10, background: "#fff", border: "1px solid var(--ink-08)" }}>
        <span style={{ color: "var(--ink-40)", display: "flex" }}>{sharedIcon}</span>
        <Meta style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sharedWith}</Meta>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Button variant="surface" style={{ flex: 1 }}>Skip</Button>
        <Button variant="primary" style={{ flex: 1.3 }}><IconAdd size={17} />Add to plan</Button>
      </div>
    </div>
  );
}
function S_FillView() {
  return (
    <Phone>
      <TopBar title="Fill the seats" />
      <Body_scroll style={{ padding: "6px 20px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* plan card — always visible */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, borderRadius: 16, background: "var(--blue-tint)" }}>
          <div style={{ width: 52, height: 52, borderRadius: 13, background: `url(${IMG("hero-padel.png")}) center/cover` }} />
          <div style={{ flex: 1 }}>
            <Body style={{ fontWeight: 500 }}>Friday Padel</Body>
            <div style={{ display: "flex", gap: 10, marginTop: 3 }}><MetaRow icon={<IconClock />}>Fri 7:00 PM</MetaRow><MetaRow icon={<IconLocation />}>Al Quoz</MetaRow></div>
          </div>
        </div>
        {/* seat row */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <SectionHeader title="Seats · 2 of 6 open" />
          <div style={{ display: "flex", gap: 12, alignItems: "center", paddingBottom: 4 }}>
            <Seat kind="filled" src={AV(1)} /><Seat kind="filled" src={AV(2)} /><Seat kind="filled" initials="DR" />
            <Seat kind="filled" src={AV(3)} /><Seat kind="candidate" src={AV(5)} /><Seat kind="empty" />
          </div>
          <Meta>Your 4 friends are in. Gather found matches for the 2 open seats.</Meta>
        </div>
        {/* candidates */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Meta style={{ fontWeight: 500, textTransform: "uppercase", letterSpacing: ".4px", color: "var(--ink-40)" }}>Suggested for open seats</Meta>
          <CandidateStrip src={AV(5)} name="Yousef" common="5" sharedWith="Friends with Omar · plays padel" sharedIcon={<IconUsers size={15} />} />
          <CandidateStrip src={AV(6)} name="Mariam" common="3" sharedWith="In your Padel regulars circle" sharedIcon={<IconUsers size={15} />} />
          <button className="gx-label gx-press" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            padding: "13px 16px", borderRadius: "var(--r-button)", cursor: "pointer", background: "var(--blue-tint)",
            color: "var(--blue-500)", border: "1px solid transparent", width: "100%", fontFamily: "var(--font-ui)" }}>
            <AvatarStack people={[{ src: AV(7) }, { src: AV(4) }, { src: AV(3) }]} size={22} max={3} overlap={9} />
            See 9 more matches<IconChevronRight size={16} />
          </button>
        </div>
        <div style={{ height: 10 }} />
      </Body_scroll>
      <div style={{ padding: "10px 20px 14px", flexShrink: 0 }}><Button variant="surface" size="lg" full>Done — keep 1 seat open</Button></div>
    </Phone>
  );
}

// 3.5 Plan locked
function S_Locked() {
  const ppl = [{ src: AV(1), n: "Omar" }, { src: AV(2), n: "Sara" }, { initials: "DR", n: "Dana" }, { src: AV(3), n: "Lena" }, { src: AV(5), n: "Yousef" }, { src: AV(6), n: "Mariam" }];
  return (
    <Phone statusDark>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,var(--ink-900),#13284f)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")", opacity: .04 }} />
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", padding: "0 24px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "var(--green-500)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 30px rgba(3,201,119,.4)" }}><IconCheck size={36} /></div>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 8 }}>
            <ScreenTitle style={{ color: "#fff", fontSize: 30 }}>Your plan is set</ScreenTitle>
            <Body style={{ color: "rgba(255,255,255,.7)" }}>6 people are in for Friday Padel.</Body>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, maxWidth: 300, marginTop: 6 }}>
            {ppl.map((p, i) => <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: 56 }}>
              <Avatar {...p} size={48} ring style={{ border: "2px solid rgba(255,255,255,.25)" }} />
              <span className="gx-meta" style={{ color: "rgba(255,255,255,.8)" }}>{p.n}</span></div>)}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 18 }}>
          <Button variant="primary" size="lg" full><IconMessage size={18} />Open chat</Button>
          <Button size="lg" full style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid transparent" }}><IconWhatsApp size={18} />Share to WhatsApp</Button>
        </div>
      </div>
    </Phone>
  );
}

Object.assign(window, { S_PlanComposer, S_NudgeComposer, S_Review, S_FillView, S_Locked });
