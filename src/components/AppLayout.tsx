import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Notifications", path: "/notifications" },
  { label: "Send", path: "/send" },
  { label: "Queues", path: "/queues" },
  { label: "Templates", path: "/templates" },
  { label: "Logs", path: "/logs" },
  { label: "Settings", path: "/settings" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside
        className={`flex-shrink-0 border-r border-border flex flex-col transition-all duration-150 ${
          collapsed ? "w-0 overflow-hidden" : "w-[220px]"
        }`}
      >
        <div className="h-14 flex items-center px-4 border-b border-border">
          <span className="font-display text-base font-semibold tracking-tight text-foreground">
            Notify
          </span>
        </div>
        <nav className="flex-1 py-4 space-y-0.5">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${active ? "nav-item-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="status-dot status-dot-good" />
            <span className="text-xs text-muted-foreground">All systems operational</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center justify-between px-6 border-b border-border flex-shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ghost-button px-2 py-1 text-xs"
          >
            {collapsed ? "☰" : "←"}
          </button>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
