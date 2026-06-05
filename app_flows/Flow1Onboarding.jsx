// Flow 1 — Onboarding & Auth (10 screens). Each returns a <Phone>.
const WARM = { padel: "linear-gradient(150deg,#E8A14B,#C5612A)", dinner: "linear-gradient(150deg,#D98A4A,#9C3F2E)",
  films: "linear-gradient(150deg,#5566C9,#2E2F66)", hikes: "linear-gradient(150deg,#7BA05B,#3F5E33)",
  desert: "linear-gradient(150deg,#E6B36A,#B5702F)", gym: "linear-gradient(150deg,#6B7280,#2D3340)",
  coffee: "linear-gradient(150deg,#B98A5E,#6E4426)", drinks: "linear-gradient(150deg,#C56B86,#7A2F49)",
  work: "linear-gradient(150deg,#5B8AA0,#2F4F5E)", gallery: "linear-gradient(150deg,#A77BB5,#5E366B)" };
const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

// 1.1 Splash
function S_Splash() {
  return (
    <Phone bg="var(--ink-900)" statusDark>
      <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE, opacity: .05 }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, position: "relative" }}>
        <span className="gx-brandmark" style={{ fontSize: 44, color: "#fff" }}>Gather</span>
        <div style={{ width: 30, height: 3, borderRadius: 2, background: "var(--blue-500)" }} />
      </div>
      <span className="gx-meta" style={{ position: "absolute", bottom: 36, left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,.4)" }}>Dubai · 2026</span>
    </Phone>
  );
}

// 1.2 Welcome
function S_Welcome() {
  return (
    <Phone>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ height: 360, margin: "4px 16px 0", borderRadius: 24, position: "relative", overflow: "hidden",
          background: `url(${IMG("hero-padel.png")}) center/cover` }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(9,23,50,.55),transparent 55%)" }} />
          <span className="gx-brandmark" style={{ position: "absolute", top: 22, left: 22, fontSize: 26, color: "#fff" }}>Gather</span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "28px 24px 24px" }}>
          <ScreenTitle style={{ fontSize: 32, lineHeight: "37px" }}>Plan real things with your people in Dubai.</ScreenTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Button variant="primary" size="lg" full>Get started</Button>
            <Meta style={{ textAlign: "center" }}>Phone-first · no passwords, no feeds</Meta>
          </div>
        </div>
      </div>
    </Phone>
  );
}

// 1.3 Phone number
function S_Phone() {
  return (
    <Phone>
      <TopBar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 24px 24px", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ScreenTitle>What's your number?</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>We'll text you a code to verify it's you.</Body>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "14px 16px", borderRadius: "var(--r-button)",
            border: "1px solid var(--ink-08)", background: "var(--surface)" }}>
            <span style={{ fontSize: 18 }}>🇦🇪</span><span className="gx-numeric" style={{ fontSize: 17 }}>+971</span></div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "14px 16px", borderRadius: "var(--r-button)",
            border: "1.5px solid var(--blue-500)", background: "#fff" }}>
            <span className="gx-numeric" style={{ fontSize: 17, color: "var(--ink-900)" }}>50 123 4567</span>
            <span style={{ width: 1.5, height: 20, background: "var(--blue-500)", marginLeft: 1 }} /></div>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Button variant="primary" size="lg" full>Continue</Button>
          <Meta style={{ textAlign: "center", lineHeight: "16px" }}>By continuing you agree to our Terms &amp; Privacy Policy.</Meta>
        </div>
      </div>
    </Phone>
  );
}

// 1.4 OTP
function S_OTP() {
  const digits = ["2", "9", "4", "", "", ""];
  return (
    <Phone>
      <TopBar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 24px 24px", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ScreenTitle>Enter the code</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>Sent to +971 50 123 4567</Body>
        </div>
        <div style={{ display: "flex", gap: 9 }}>
          {digits.map((d, i) => (
            <div key={i} style={{ flex: 1, height: 58, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
              background: d ? "#fff" : "var(--surface)", border: "1.5px solid " + (i === 3 ? "var(--blue-500)" : d ? "var(--ink-08)" : "var(--ink-08)") }}>
              <span className="gx-numeric" style={{ fontSize: 24, color: "var(--ink-900)" }}>{d}</span>
              {i === 3 && <span style={{ width: 1.5, height: 24, background: "var(--blue-500)" }} />}
            </div>
          ))}
        </div>
        <Meta style={{ color: "var(--ink-40)" }}>Resend in 30s</Meta>
        <div style={{ flex: 1 }} />
        <Button variant="primary" size="lg" full disabled>Verify</Button>
      </div>
    </Phone>
  );
}

// 1.5 Name + photo
function S_NamePhoto() {
  return (
    <Phone>
      <TopBar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 24px 24px", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ScreenTitle>Add your name &amp; face</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>People only see real plans with real people. A photo is required.</Body>
        </div>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}>
          <div style={{ position: "relative" }}>
            <Avatar src={AV("vino")} size={104} />
            <div style={{ position: "absolute", bottom: -2, right: -2, width: 36, height: 36, borderRadius: "50%",
              background: "var(--blue-500)", color: "#fff", border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconCamera size={18} /></div>
          </div>
        </div>
        <Field label="First name" value="Vino" />
        <div style={{ flex: 1 }} />
        <Button variant="primary" size="lg" full>Continue</Button>
      </div>
    </Phone>
  );
}

// 1.6 Activity picker
function ActivityTile({ name, img, grad, selected }) {
  return (
    <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", aspectRatio: "1/1",
      outline: selected ? "2.5px solid var(--blue-500)" : "none", outlineOffset: -2.5 }}>
      <div style={{ position: "absolute", inset: 0, background: img ? `url(${img}) center/cover` : grad }} />
      {!img && <div style={{ position: "absolute", inset: 0, backgroundImage: NOISE, opacity: .12, mixBlendMode: "overlay" }} />}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,.55),transparent 60%)" }} />
      <span className="gx-label" style={{ position: "absolute", left: 12, bottom: 11, color: "#fff" }}>{name}</span>
      {selected && <div style={{ position: "absolute", top: 9, right: 9, width: 24, height: 24, borderRadius: "50%",
        background: "var(--blue-500)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><IconCheck size={15} /></div>}
    </div>
  );
}
function S_Activities() {
  const tiles = [
    { name: "Padel", img: IMG("hero-padel.png"), selected: true },
    { name: "Dinner", img: IMG("hero-dinner.png"), selected: true },
    { name: "Films", grad: WARM.films },
    { name: "Hikes", grad: WARM.hikes, selected: true },
    { name: "Desert", grad: WARM.desert },
    { name: "Gym", grad: WARM.gym },
    { name: "Coffee", grad: WARM.coffee },
    { name: "Drinks", grad: WARM.drinks },
    { name: "Work sessions", grad: WARM.work },
  ];
  return (
    <Phone>
      <TopBar right={<Meta style={{ color: "var(--blue-500)", fontWeight: 500 }}>3/3</Meta>} />
      <div style={{ padding: "8px 24px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
        <ScreenTitle>What are you into?</ScreenTitle>
        <Body style={{ color: "var(--ink-60)" }}>Pick at least 3 — we'll surface plans around them.</Body>
      </div>
      <Body_scroll style={{ padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {tiles.map((t) => <ActivityTile key={t.name} {...t} />)}
        </div>
        <div style={{ height: 12 }} />
      </Body_scroll>
      <div style={{ padding: "10px 24px 14px", flexShrink: 0 }}><Button variant="primary" size="lg" full>Continue</Button></div>
    </Phone>
  );
}

// 1.7 Contacts permission (soft-ask sheet)
function S_Contacts() {
  return (
    <Phone bg="var(--ink-900)" statusDark>
      <div style={{ position: "absolute", inset: 0, background: `url(${IMG("hero-dinner.png")}) center/cover`, opacity: .5 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(9,23,50,.95),rgba(9,23,50,.5))" }} />
      <div style={{ flex: 1 }} />
      <div style={{ position: "relative", margin: 12, background: "#fff", borderRadius: 28, padding: "24px 22px 20px",
        display: "flex", flexDirection: "column", gap: 16, boxShadow: "var(--shadow-float)" }}>
        <div style={{ width: 52, height: 52, borderRadius: 16, background: "var(--blue-tint)", color: "var(--blue-500)",
          display: "flex", alignItems: "center", justifyContent: "center" }}><IconContacts size={26} /></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <ScreenTitle style={{ fontSize: 24 }}>Find your friends</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>See which of your friends are already on Gather. We never message anyone or store your contacts.</Body>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Button variant="primary" size="lg" full>Allow</Button>
          <Button variant="surface" size="lg" full>Not now</Button>
        </div>
      </div>
    </Phone>
  );
}

// 1.8 Friends found
function S_FriendsFound() {
  const found = [
    { n: "Sara K.", a: AV(2), sub: "2 mutual circles" },
    { n: "Omar H.", a: AV(1), sub: "Padel regulars" },
    { n: "Lena M.", a: AV(3), sub: "JBR Brunch" },
  ];
  return (
    <Phone>
      <TopBar />
      <div style={{ padding: "8px 24px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
        <AvatarStack people={found.map((f) => ({ src: f.a }))} size={48} overlap={14} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <ScreenTitle>3 friends are already on Gather</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>Follow them to start seeing their plans.</Body>
        </div>
      </div>
      <Body_scroll style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
        {found.map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 18, background: "var(--surface)" }}>
            <Avatar src={f.a} size={44} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
              <Body style={{ fontWeight: 500 }}>{f.n}</Body><Meta>{f.sub}</Meta></div>
            <Button variant={i === 0 ? "ghost" : "outline"} size="sm">{i === 0 ? "Following" : "Follow"}</Button>
          </div>
        ))}
      </Body_scroll>
      <div style={{ padding: "12px 24px 14px", flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <Button variant="primary" size="lg" full>Follow all</Button>
        <Meta style={{ textAlign: "center", color: "var(--ink-40)" }}>Skip — I'll do this later</Meta>
      </div>
    </Phone>
  );
}

// 1.9 IG handle (optional)
function S_Instagram() {
  return (
    <Phone>
      <TopBar right={<Meta style={{ color: "var(--ink-40)" }}>Skip</Meta>} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "8px 24px 24px", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ScreenTitle>Add your Instagram?</ScreenTitle>
          <Body style={{ color: "var(--ink-60)" }}>Optional — helps friends recognise you. Only people in your plans can see it.</Body>
        </div>
        <Field label="Instagram handle" value="" placeholder="yourhandle" prefix={<span className="gx-numeric" style={{ fontSize: 16, color: "var(--ink-40)" }}>@</span>} />
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button variant="primary" size="lg" full>Continue</Button>
          <Meta style={{ textAlign: "center", color: "var(--ink-40)" }}>Skip for now</Meta>
        </div>
      </div>
    </Phone>
  );
}

// 1.10 Land in home (welcome overlay)
function S_WelcomeOverlay() {
  return (
    <Phone>
      <div style={{ position: "absolute", inset: 0, filter: "blur(2px)", opacity: .4, pointerEvents: "none" }}>
        <div style={{ padding: "8px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar src={AV("vino")} size={32} /><Title>Good evening, Vino!</Title></div>
          </div>
          <div style={{ height: 200, borderRadius: 24, background: `url(${IMG("hero-dinner.png")}) center/cover` }} />
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, background: "rgba(9,23,50,.45)", backdropFilter: "blur(3px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--blue-500)", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-float)" }}><IconCheck size={32} /></div>
        <ScreenTitle style={{ color: "#fff", fontSize: 30 }}>Welcome, Vino</ScreenTitle>
        <Body style={{ color: "rgba(255,255,255,.7)" }}>Let's find your people.</Body>
      </div>
    </Phone>
  );
}

Object.assign(window, { S_Splash, S_Welcome, S_Phone, S_OTP, S_NamePhoto, S_Activities, S_Contacts, S_FriendsFound, S_Instagram, S_WelcomeOverlay });
