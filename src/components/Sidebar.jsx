import { NavLink, useNavigate } from "react-router-dom";
import { clearToken } from "../utils/auth.js";

export default function Sidebar({ activeView = "dashboard", onSelect }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  const linkBase =
    "flex items-center justify-between rounded-full px-4 py-2 text-sm font-medium transition-colors";

  return (
    <aside className="flex h-full w-60 flex-col justify-between border-r border-neutral-200 bg-black text-white">
      <div className="px-4 py-5">
        <div className="mb-8 flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white text-xs font-bold">
            TM
          </span>
          <span className="text-sm font-semibold tracking-tight">TaskManager</span>
        </div>

        <nav className="space-y-2 text-xs uppercase tracking-wide">
          <NavLink
            to="/dashboard"
            onClick={() => onSelect && onSelect("dashboard")}
            className={({ isActive }) =>
              `${linkBase} ${
                isActive || activeView === "dashboard"
                  ? "bg-white text-black"
                  : "text-neutral-300"
              }`
            }
          >
            <span>Dashboard</span>
          </NavLink>
          <button
            type="button"
            onClick={() => onSelect && onSelect("tasks")}
            className={`${linkBase} w-full text-left ${
              activeView === "tasks"
                ? "bg-white text-black"
                : "text-neutral-300 hover:text-white"
            }`}
          >
            <span>Tasks</span>
          </button>
        </nav>
      </div>

      <div className="border-t border-neutral-800 px-4 py-4">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full rounded-full border border-neutral-600 px-4 py-2 text-xs font-medium uppercase tracking-wide text-neutral-300 transition hover:border-white hover:text-white"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

