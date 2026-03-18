import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { Avatar } from "../../components/Avatar.jsx";
import { Button } from "../../components/Button.jsx";
import { cn } from "../../utils/cn";

function SidebarLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
          isActive
            ? "bg-slate-900 text-slate-100 border border-slate-800"
            : "text-slate-300 hover:bg-slate-900/60 hover:text-slate-100"
        )
      }
    >
      {children}
    </NavLink>
  );
}

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  async function onLogout() {
    await logout();
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="h-screen grid grid-cols-[320px_1fr]">
        <aside className="border-r border-slate-800 bg-slate-950/40">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <Link to="/app" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl bg-brand-600 grid place-items-center shadow-lg shadow-brand-600/20">
                <span className="font-bold">C</span>
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight">Chatty</div>
                <div className="text-xs text-slate-500 -mt-0.5">
                  {user?.status || "online"}
                </div>
              </div>
            </Link>
            <Button variant="ghost" size="sm" onClick={toggle}>
              {theme === "dark" ? "Light" : "Dark"}
            </Button>
          </div>

          <div className="p-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-3 flex items-center gap-3">
              <Avatar src={user?.avatar} name={user?.name} size={40} />
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{user?.name}</div>
                <div className="text-xs text-slate-500 truncate">{user?.email}</div>
              </div>
              <div className="ml-auto">
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </div>
            </div>

            <div className="mt-4 space-y-1">
              <SidebarLink to="/app/chat">Chats</SidebarLink>
              <SidebarLink to="/app/profile">Profile</SidebarLink>
              <SidebarLink to="/app/settings">Settings</SidebarLink>
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="text-xs text-slate-500">
              Tip: Create a private chat by selecting a user inside the chat view.
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

