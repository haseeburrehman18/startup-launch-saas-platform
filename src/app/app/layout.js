"use client";
import { useEffect, useState } from "react";
import SideNavBar from "@/components/sideNavBar";
import TopNavbar from "@/components/topNavbar";
import { StartupProvider } from "@/components/StartupProvider";

export default function AdminLayout({ children }) {
  const [nav, setnavOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setnavOpen(true);
    }
  }, []);

  return (
    <StartupProvider>
      <div className="flex min-h-screen bg-gray-100">
        <SideNavBar nav={nav} setnavOpen={setnavOpen} />
        {nav && (
          <button
            type="button"
            aria-label="Close sidebar"
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setnavOpen(false)}
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <TopNavbar tooglenav={() => setnavOpen((open) => !open)} />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </StartupProvider>
  );
}
