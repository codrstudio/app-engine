import { Outlet } from "react-router";
import { useMobile } from "@/hooks/use-mobile";
import { BottomNav } from "./bottom-nav";
import { Sidebar } from "./sidebar";
import { UpdatePrompt } from "@/components/pwa/update-prompt";

export function AppShell() {
  const isMobile = useMobile();

  if (isMobile) {
    return (
      <div className="flex min-h-dvh flex-col">
        {/* Sticky header */}
        <header className="sticky top-0 z-30 flex h-12 items-center border-b border-border bg-card/80 px-4 backdrop-blur-lg">
          <span className="text-sm font-semibold text-foreground">App</span>
        </header>

        {/* Content */}
        <main className="flex-1 pb-16">
          <Outlet />
        </main>

        <BottomNav />
        <UpdatePrompt />
      </div>
    );
  }

  return (
    <div className="flex h-dvh">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <UpdatePrompt />
    </div>
  );
}
