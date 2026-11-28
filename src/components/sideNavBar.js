"use client";
import React from "react";
import {
  RiMenuFold2Line,
  RiMenuFoldLine,
  RiPriceTag3Line,
  RiRocketLine,
  RiLayoutLine,
} from "react-icons/ri";
import { MdOutlineColorLens, MdOutlineDashboard } from "react-icons/md";
import { TbSpeakerphone } from "react-icons/tb";
import { CgLoadbarSound } from "react-icons/cg";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { GrDocumentText } from "react-icons/gr";
import { BiLineChart } from "react-icons/bi";
import { IoSettingsOutline } from "react-icons/io5";

const items = [
  { icon: MdOutlineDashboard, label: "Overview", page: "/app/Overview" },
  { icon: FiSearch, label: "Idea Validation", page: "/app/IdeaValidation" },
  { icon: GrDocumentText, label: "Business Plan", page: "/app/Businessplan" },
  { icon: MdOutlineColorLens, label: "Brand & Design", page: "/app/Brand&Design" },
  { icon: BiLineChart, label: "Financials", page: "/app/Financials" },
  { icon: RiLayoutLine, label: "Website", page: "/app/Website" },
  { icon: TbSpeakerphone, label: "Marketing", page: "/app/Marketing" },
  { icon: RiRocketLine, label: "Launch Plan", page: "/app/LaunchPlan" },
  { icon: CgLoadbarSound, label: "Growth & Scaling", page: "/app/Growth&Scaling" },
];

const secondary = [
  { icon: RiPriceTag3Line, label: "Pricing", page: "/app/Subscription" },
  { icon: IoSettingsOutline, label: "Settings", page: "/app/setting" },
];

function SideNavBar({ setnavOpen, nav }) {
  const path = usePathname();

  function closeOnMobile() {
    if (window.innerWidth < 1024) setnavOpen(false);
  }

  function itemClass(active) {
    return `flex h-11 items-center gap-3 rounded-xl mx-2 px-3 text-sm font-semibold transition-colors ${
      nav ? "" : "lg:justify-center lg:px-0"
    } ${
      active
        ? "bg-linear-to-r from-[#15ccbd] to-[#17b7d0] text-white"
        : "text-gray-600 hover:bg-linear-to-r hover:from-[#15ccbd] hover:to-[#17b7d0] hover:text-white"
    }`;
  }

  function renderLink(item) {
    const active = path === item.page;
    const Icon = item.icon;
    return (
      <Link
        key={item.page}
        href={item.page}
        title={item.label}
        onClick={closeOnMobile}
        className={itemClass(active)}
      >
        <Icon className="size-5 shrink-0" />
        {nav && <span className="truncate">{item.label}</span>}
      </Link>
    );
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-700 dark:bg-gray-800 lg:sticky lg:top-0 lg:z-30 ${
        nav
          ? "w-64 translate-x-0"
          : "w-64 -translate-x-full lg:w-[4.5rem] lg:translate-x-0"
      }`}
    >
      <div
        className={`flex h-[4.5rem] shrink-0 items-center border-b border-gray-200 dark:border-gray-700 ${
          nav ? "justify-between px-4" : "justify-center"
        }`}
      >
        {nav ? (
          <>
            <Link
              href="/app/Overview"
              onClick={closeOnMobile}
              className="bg-linear-to-r from-[#15ccbd] to-[#17b7d0] bg-clip-text text-2xl font-bold text-transparent"
            >
              Xorvia
            </Link>
            <button
              type="button"
              aria-label="Collapse sidebar"
              className="text-black dark:text-white"
              onClick={() => setnavOpen(false)}
            >
              <RiMenuFoldLine className="size-5" />
            </button>
          </>
        ) : (
          <button
            type="button"
            aria-label="Expand sidebar"
            className="text-black dark:text-white"
            onClick={() => setnavOpen(true)}
          >
            <RiMenuFold2Line className="size-5" />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden py-3">
        {items.map(renderLink)}
        <div className="mx-4 my-2 h-px shrink-0 bg-gray-200" />
        {secondary.map(renderLink)}
      </nav>
    </aside>
  );
}

export default SideNavBar;
