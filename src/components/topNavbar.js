"use client";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaAngleRight, FaAngleDown } from "react-icons/fa6";
import { TiThMenu } from "react-icons/ti";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { toast } from "sonner";
import { FaUser } from "react-icons/fa";
import { useStartup } from "./StartupProvider";
import Link from "next/link";
import { readAvatar, signOutToHome } from "../lib/clientActions";

function TopNavbar({ tooglenav }) {
  const { user } = useStartup();
  const [avatar, setAvatar] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const initials = user?.name
    ?.split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const sync = () => setAvatar(readAvatar());
    sync();
    window.addEventListener("xorvia-avatar", sync);
    return () => window.removeEventListener("xorvia-avatar", sync);
  }, []);

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    toast.success("Signed out");
    await signOutToHome();
  }

  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean);
  const formattedSegement = segment.map(
    (seg) => seg.charAt(0).toUpperCase() + seg.slice(1),
  );
  const pageTitle =
    formattedSegement[formattedSegement.length - 1] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-[4.5rem] shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Toggle sidebar"
          onClick={tooglenav}
          className="text-xl text-gray-700 lg:hidden dark:text-gray-200"
        >
          <TiThMenu />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-1 truncate text-[11px] text-gray-400">
            <Link href="/app/Overview" className="hover:text-gray-600">
              Home
            </Link>
            {formattedSegement.map((item) => (
              <React.Fragment key={item}>
                <FaAngleRight className="shrink-0" />
                <span className="truncate">{item}</span>
              </React.Fragment>
            ))}
          </div>
          <h1 className="truncate text-lg font-bold text-black md:text-2xl dark:text-gray-100">
            {pageTitle}
          </h1>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 rounded-full outline-none">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-50 font-sans text-sm text-blue-700">
            {avatar ? (
              <img src={avatar} alt="" className="h-full w-full object-cover" />
            ) : (
              initials || <FaUser />
            )}
          </span>
          <FaAngleDown className="text-gray-600" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="mt-2 w-44 bg-white dark:bg-neutral-900"
        >
          <DropdownMenuLabel className="max-w-40 truncate capitalize">
            {user?.name || "Account"}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/app/setting">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={signingOut}
            onSelect={(event) => {
              event.preventDefault();
              handleLogout();
            }}
          >
            {signingOut ? "Signing out..." : "Logout"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

export default TopNavbar;
