"use client";
import { useEffect, useState } from "react";
import SideNavBar from "@/components/sideNavBar";
import TopNavbar from "@/components/topNavbar";
import { StartupProvider, StartupRequiredBanner, useStartup } from "@/components/StartupProvider";
import PageLoader from "@/components/PageLoader";

function AppPageContent({ children }) {
  const { loading } = useStartup();
  return loading ? <PageLoader label="Loading your workspace..." /> : children;
}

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
          <StartupRequiredBanner />
          <main className="min-w-0 flex-1">
            <AppPageContent>{children}</AppPageContent>
          </main>
        </div>
      </div>
    </StartupProvider>
  );
}
