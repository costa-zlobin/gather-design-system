// Gather — extra icons for the app flows. Same GIcon contract (currentColor, 20-box).
// GIcon comes from ../ui_kits/app/Icons.jsx (loaded first).

const IconCamera = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <path d="M3 7.5a2 2 0 0 1 2-2h1l1-1.6h6L14 5.5h1a2 2 0 0 1 2 2V14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5Z" />
    <circle cx="10" cy="10.5" r="2.6" />
  </GIcon>
);
const IconPhone = (p) => (
  <GIcon {...p} vb="0 0 20 20">
    <path fill="currentColor" d="M7.6 3.2c.4-.9-.1-1.4-.7-1.5l-2-.3c-.6-.1-1.2.2-1.4.8C2.3 5.4 3 9.3 5.8 12.1c2.8 2.8 6.7 3.5 9.9 2.3.6-.2.9-.8.8-1.4l-.3-2c-.1-.6-.6-1.1-1.5-.7l-1.9.8c-.3.1-.6.1-.9-.1-.6-.4-1.4-1-2-1.6-.6-.6-1.2-1.4-1.6-2-.2-.3-.2-.6-.1-.9l.8-1.9Z" />
  </GIcon>
);
const IconShield = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <path d="M10 2.5 4 4.7v4.1c0 3.4 2.4 6.6 6 7.7 3.6-1.1 6-4.3 6-7.7V4.7L10 2.5Z" />
    <path d="M7.6 9.8 9.3 11.5 12.6 8" />
  </GIcon>
);
const IconContacts = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <circle cx="7" cy="7" r="2.6" />
    <path d="M2.8 15.2a4.2 4.2 0 0 1 8.4 0" />
    <path d="M13 5.2a2.6 2.6 0 0 1 0 5" />
    <path d="M14 12.2a4.2 4.2 0 0 1 3.2 3" />
  </GIcon>
);
const IconWhatsApp = (p) => (
  <GIcon {...p} vb="0 0 20 20">
    <path fill="currentColor" fillRule="evenodd" d="M10 1.7a8.3 8.3 0 0 0-7.1 12.6L1.7 18.3l3.6-1.1A8.3 8.3 0 1 0 10 1.7Zm0 1.5a6.8 6.8 0 0 1 5.4 10.9 6.8 6.8 0 0 1-8.7 1.8l-.3-.2-2.1.6.6-2-.2-.3A6.8 6.8 0 0 1 10 3.2Zm-2.4 3c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2.1.8 2.5.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3-.3-.2-1.5-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.6.9-.8 1-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.4Z" />
  </GIcon>
);
const IconSliders = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.6}>
    <path d="M4 6h7M14.5 6H16M4 14h2M9.5 14H16" />
    <circle cx="12.5" cy="6" r="2" />
    <circle cx="7.5" cy="14" r="2" />
  </GIcon>
);
const IconSpark = (p) => (
  <GIcon {...p} vb="0 0 20 20">
    <path fill="currentColor" d="M10 1.8c.3 2.6 1.3 4.7 3 5.8.9.6 1.9 1 3.2 1.2-2.6.4-4.6 1.4-5.7 3.2-.5.8-.9 1.9-1.1 3.2-.2-2.6-1.2-4.6-3-5.7-.8-.5-1.9-.9-3.2-1.1 2.6-.4 4.7-1.4 5.8-3.2.5-.9.8-1.9 1-3.4Z" />
    <path fill="currentColor" d="M15.6 12.3c.1 1.2.6 2.1 1.4 2.6.4.3.9.4 1.5.5-1.2.2-2.1.6-2.6 1.5-.2.4-.4.8-.5 1.4-.1-1.2-.5-2.1-1.4-2.6-.4-.2-.8-.4-1.4-.5 1.2-.2 2.1-.6 2.6-1.4.2-.4.3-.9.4-1.5Z" />
  </GIcon>
);
const IconClose = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.8}>
    <path d="M5 5 15 15M15 5 5 15" />
  </GIcon>
);
const IconShare = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <circle cx="6" cy="10" r="2.2" /><circle cx="14" cy="5" r="2.2" /><circle cx="14" cy="15" r="2.2" />
    <path d="M8 9 12 6M8 11l4 3" />
  </GIcon>
);
const IconWallet = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <rect x="2.8" y="5" width="14.4" height="10" rx="2.6" />
    <path d="M2.8 8.2h14.4" /><circle cx="13.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
  </GIcon>
);
const IconEdit = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <path d="M13.5 3.5l3 3L7 16l-3.5.5L4 13l9.5-9.5Z" /><path d="M12 5l3 3" />
  </GIcon>
);
const IconCheckCircle = (p) => (
  <GIcon {...p} vb="0 0 20 20">
    <path fill="currentColor" fillRule="evenodd" d="M10 1.7a8.3 8.3 0 1 0 0 16.6 8.3 8.3 0 0 0 0-16.6Zm3.9 6.1a.9.9 0 0 0-1.3-1.2L9 10.2 7.4 8.6a.9.9 0 1 0-1.3 1.3l2.3 2.3c.4.3.9.3 1.3 0l4.2-4.4Z" />
  </GIcon>
);
const IconPlusCircle = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <circle cx="10" cy="10" r="7.3" /><path d="M10 6.5v7M6.5 10h7" />
  </GIcon>
);
const IconUsers = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <circle cx="8" cy="7" r="2.8" /><path d="M3 15.5a5 5 0 0 1 10 0" />
    <path d="M14 4.5a2.8 2.8 0 0 1 0 5.4" /><path d="M15 11.5a5 5 0 0 1 2.5 4" />
  </GIcon>
);
const IconArrowRight = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.8}>
    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
  </GIcon>
);
const IconGrid = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.5}>
    <rect x="3" y="3" width="6" height="6" rx="1.6" /><rect x="11" y="3" width="6" height="6" rx="1.6" />
    <rect x="3" y="11" width="6" height="6" rx="1.6" /><rect x="11" y="11" width="6" height="6" rx="1.6" />
  </GIcon>
);
const IconList = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.7}>
    <path d="M7 5h9M7 10h9M7 15h9" /><circle cx="3.5" cy="5" r="1" fill="currentColor" stroke="none" />
    <circle cx="3.5" cy="10" r="1" fill="currentColor" stroke="none" /><circle cx="3.5" cy="15" r="1" fill="currentColor" stroke="none" />
  </GIcon>
);
const IconSettings = (p) => (
  <GIcon {...p} vb="0 0 20 20" strokeMode sw={1.4}>
    <circle cx="10" cy="10" r="2.4" />
    <path d="M10 2.5v2M10 15.5v2M17.5 10h-2M4.5 10h-2M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4M15.3 15.3l-1.4-1.4M6.1 6.1 4.7 4.7" />
  </GIcon>
);

Object.assign(window, {
  IconCamera, IconPhone, IconShield, IconContacts, IconWhatsApp, IconSliders, IconSpark,
  IconClose, IconShare, IconWallet, IconEdit, IconCheckCircle, IconPlusCircle, IconUsers,
  IconArrowRight, IconGrid, IconList, IconSettings,
});
