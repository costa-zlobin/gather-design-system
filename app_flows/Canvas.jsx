// Assembles all flow screens into a sectioned design canvas.
// DCArtboard must be a DIRECT child of DCSection (canvas filters by exact type).
const ART = { width: 375, height: 812 };

function CanvasApp() {
  return (
    <DesignCanvas>
      <DCSection id="flow1" title="Flow 1 · Onboarding & Auth" subtitle="Phone-first first run — splash → land in home">
        <DCArtboard id="s1-1" label="1.1 Splash" {...ART}><S_Splash /></DCArtboard>
        <DCArtboard id="s1-2" label="1.2 Welcome" {...ART}><S_Welcome /></DCArtboard>
        <DCArtboard id="s1-3" label="1.3 Phone number" {...ART}><S_Phone /></DCArtboard>
        <DCArtboard id="s1-4" label="1.4 OTP" {...ART}><S_OTP /></DCArtboard>
        <DCArtboard id="s1-5" label="1.5 Name + photo" {...ART}><S_NamePhoto /></DCArtboard>
        <DCArtboard id="s1-6" label="1.6 Activity picker" {...ART}><S_Activities /></DCArtboard>
        <DCArtboard id="s1-7" label="1.7 Contacts permission" {...ART}><S_Contacts /></DCArtboard>
        <DCArtboard id="s1-8" label="1.8 Friends found" {...ART}><S_FriendsFound /></DCArtboard>
        <DCArtboard id="s1-9" label="1.9 Instagram (optional)" {...ART}><S_Instagram /></DCArtboard>
        <DCArtboard id="s1-10" label="1.10 Land in home" {...ART}><S_WelcomeOverlay /></DCArtboard>
      </DCSection>

      <DCSection id="flow2" title="Flow 2 · Core tabs" subtitle="The tabs beyond Home — Plans (list & calendar), plan detail, create chooser, chats, profiles">
        <DCArtboard id="s2-1" label="2.1 Plans · list" {...ART}><S_PlansTab /></DCArtboard>
        <DCArtboard id="s2-2" label="2.2 Plans · calendar" {...ART}><S_CalendarView /></DCArtboard>
        <DCArtboard id="s2-3" label="2.3 Plan detail" {...ART}><S_PlanDetail /></DCArtboard>
        <DCArtboard id="s2-4" label="2.4 Create chooser" {...ART}><S_CreateChooser /></DCArtboard>
        <DCArtboard id="s2-5" label="2.5 Chat list" {...ART}><S_ChatList /></DCArtboard>
        <DCArtboard id="s2-6" label="2.6 Chat thread" {...ART}><S_ChatThread /></DCArtboard>
        <DCArtboard id="s2-7" label="2.7 Profile · yours" {...ART}><S_ProfileMine /></DCArtboard>
        <DCArtboard id="s2-8" label="2.8 Profile · other" {...ART}><S_ProfileOther /></DCArtboard>
      </DCSection>

      <DCSection id="flow3" title="Flow 3 · Create plan & open seats" subtitle="The differentiator — starter ideas, hybrid group + algorithmic seat-fill, group always visible">
        <DCArtboard id="s3-1" label="3.1 Starter ideas" {...ART}><S_StarterIdeas /></DCArtboard>
        <DCArtboard id="s3-2" label="3.2 Plan composer" {...ART}><S_PlanComposer /></DCArtboard>
        <DCArtboard id="s3-3" label="3.3 Nudge composer" {...ART}><S_NudgeComposer /></DCArtboard>
        <DCArtboard id="s3-4" label="3.4 Review + open seats" {...ART}><S_Review /></DCArtboard>
        <DCArtboard id="s3-5" label="3.5 Open-seats fill view" {...ART}><S_FillView /></DCArtboard>
        <DCArtboard id="s3-6" label="3.6 Plan locked" {...ART}><S_Locked /></DCArtboard>
      </DCSection>

      <DCSection id="flow4" title="Flow 4 · Nudge momentum" subtitle="Flexible idea fills toward a threshold, then auto-converts to a plan">
        <DCArtboard id="s4-1" label="4.1 Nudge active" {...ART}><S_NudgeActive /></DCArtboard>
        <DCArtboard id="s4-2" label="4.2 Who's interested" {...ART}><S_WhoInterested /></DCArtboard>
        <DCArtboard id="s4-3" label="4.3 Threshold hit" {...ART}><S_ThresholdHit /></DCArtboard>
      </DCSection>

      <DCSection id="flow5" title="Flow 5 · Circles" subtitle="Recurring friend groups — invite-only, never publicly discoverable">
        <DCArtboard id="s5-1" label="5.1 Circle detail" {...ART}><S_CircleDetail /></DCArtboard>
        <DCArtboard id="s5-2" label="5.2 Create circle" {...ART}><S_CreateCircle /></DCArtboard>
      </DCSection>

      <DCSection id="flow6" title="Flow 6 · Sharing & growth" subtitle="Invite friends, follow suggestions, WhatsApp share, friend-of-friend reach, post-event follow">
        <DCArtboard id="s6-1" label="6.1 Invite friends" {...ART}><S_InviteFriends /></DCArtboard>
        <DCArtboard id="s6-2" label="6.2 People you may know" {...ART}><S_PeopleYouKnow /></DCArtboard>
        <DCArtboard id="s6-3" label="6.3 Share to WhatsApp" {...ART}><S_ShareSheet /></DCArtboard>
        <DCArtboard id="s6-4" label="6.4 Friend-of-friend opt-in" {...ART}><S_FoFOptIn /></DCArtboard>
        <DCArtboard id="s6-5" label="6.5 Post-event prompt" {...ART}><S_PostEvent /></DCArtboard>
      </DCSection>

      <DCSection id="flow7" title="Flow 7 · Empty & cold-start states" subtitle="For a brand-new user with an empty network — friendly, with several concrete ways to begin">
        <DCArtboard id="s7-1" label="7.1 Home · getting started" {...ART}><S_EmptyHome /></DCArtboard>
        <DCArtboard id="s7-2" label="7.2 Plans · starter ideas" {...ART}><S_EmptyPlans /></DCArtboard>
        <DCArtboard id="s7-3" label="7.3 Chat empty" {...ART}><S_EmptyChat /></DCArtboard>
        <DCArtboard id="s7-4" label="7.4 Profile 30%" {...ART}><S_ProfileLow /></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<CanvasApp />);
