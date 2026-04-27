import { NavLink } from "react-router-dom";
import { cn } from "../../utils/cn";

const items = [
  { to: "/home", label: "Home", icon: "🏠" },
  { to: "/societies", label: "Societies", icon: "🧩" },
  { to: "/events", label: "Events", icon: "📅" },
  { to: "/collaborations", label: "Collab", icon: "🤝" },
  { to: "/profile", label: "Profile", icon: "👤" }
];

export default function BottomNav() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[430px] px-4 pb-4">
      <div className="rounded-2xl border border-gray-200 bg-white/85 p-2 shadow-md backdrop-blur">
        <div className="grid grid-cols-5 gap-2">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-semibold transition",
                  isActive ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50",
                )
              }
            >
              <div className="text-lg leading-none">{it.icon}</div>
              <div className="leading-none">{it.label}</div>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

