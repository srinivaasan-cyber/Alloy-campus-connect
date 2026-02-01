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
      <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-2 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
        <div className="grid grid-cols-5 gap-2">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-semibold transition",
                  isActive ? "bg-white text-zinc-950" : "text-zinc-200 hover:bg-white/5",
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

