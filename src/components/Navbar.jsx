import { NavLink } from "react-router-dom";

function IconExchange({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" fill="none"/>
      <path d="M8 12h8M14 9l3 3-3 3" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 12H8M10 15l-3-3 3-3" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconMine({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M14.5 4.5L19.5 9.5L10 19a2.121 2.121 0 01-3-3L14.5 4.5z" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M4 20l3-3" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M14.5 4.5l2-2 3 3-2 2" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

function IconQuests({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8"/>
      <path d="M9 12l2 2 4-4" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function IconEarn({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8"/>
      <path d="M12 7v1m0 8v1m-3-5c0-1.1.9-2 2-2h2a2 2 0 010 4h-2a2 2 0 000 4h2a2 2 0 002-2" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

function IconFriends({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8"/>
      <path d="M3 20c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="17" cy="8" r="2.5" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.6"/>
      <path d="M21 20c0-2.761-1.791-5-4-5" stroke={active ? "#facc15" : "#6b7280"} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

const links = [
  { to: "/",        label: "Exchange", Icon: IconExchange },
  { to: "/mine",    label: "Mine",     Icon: IconMine     },
  { to: "/quests",  label: "Quests",   Icon: IconQuests   },
  { to: "/earn",    label: "Earn",     Icon: IconEarn     },
  { to: "/friends", label: "Friends",  Icon: IconFriends  },
];

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a14] border-t border-white/5">
      <div className="max-w-md mx-auto flex">
        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-3 gap-1 text-[11px] font-medium transition-colors ${
                isActive ? "text-yellow-400" : "text-gray-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon active={isActive} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
