"use client";

import React, { useRef, useState } from "react";
import { LuChevronsLeftRight } from "react-icons/lu";
import { RiDownloadLine } from "react-icons/ri";
import Websitestructurestatus from "../../../components/websitestructurestatus";
import Websitemaincomponent from "../../../components/websitemaincomponent";
import { GrDocument } from "react-icons/gr";
import { copyText, downloadText, openPrintable } from "../../../lib/clientActions";
import { toast } from "sonner";

const sections = ["Hero", "Features", "How it works", "Pricing", "FAQ"];

function page() {
  const copyRef = useRef(null);
  const [hero, setHero] = useState(
    "Sustainable Food Delivery That Cares for Your Planet",
  );
  const [heroBody, setHeroBody] = useState(
    "Order from your favorite local restaurants with zero guilt. Every delivery uses electric vehicles and biodegradable packaging, reducing your carbon footprint by 90%.",
  );

  function pageHtml() {
    return `<!doctype html><html><head><meta charset="utf-8"><title>Homepage</title></head><body>
      <h1>${hero}</h1><p>${heroBody}</p>
      <h2>Features</h2>
      <ul>
        <li>100% Electric Fleet — All deliveries made with zero emissions</li>
        <li>Eco-Friendly Packaging — Fully compostable containers and utensils</li>
        <li>Carbon Tracking — See your environmental impact with every order</li>
      </ul>
    </body></html>`;
  }

  function preview() {
    openPrintable("Homepage preview", `<h2>${hero}</h2><p>${heroBody}</p>`);
  }

  async function copyContent() {
    await copyText(`${hero}\n\n${heroBody}`);
    toast.success("Page content copied");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="flex items-center justify-end">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              downloadText("homepage.html", pageHtml(), "text/html;charset=utf-8");
              toast.success("HTML downloaded");
            }}
            className="flex items-center gap-1.5 rounded-2xl border bg-white px-5 py-3 font-semibold"
          >
            <LuChevronsLeftRight />
            Export HTML
          </button>
          <button
            type="button"
            onClick={() => {
              downloadText("webflow-embed.html", pageHtml(), "text/html;charset=utf-8");
              toast.success("Webflow embed downloaded");
            }}
            className="flex items-center gap-1.5 rounded-2xl border bg-linear-to-br from-[#15ccbd] to-[#17b7d0] px-6 py-3 font-semibold text-white"
          >
            <RiDownloadLine />
            Export to Webflow
          </button>
        </div>
      </div>
      <div className="my-6 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Websitestructurestatus title={"Total Pages"} icon={<GrDocument />} amount={"7"} color={"text-black"} />
        <Websitestructurestatus title={"Complete"} icon={<GrDocument />} amount={"5"} color={"text-blue-600"} />
        <Websitestructurestatus title={"In Progress"} icon={<GrDocument />} amount={"2"} color={"text-orange-600"} />
        <Websitestructurestatus title={"Total Sections"} icon={<GrDocument />} amount={"28"} color={"text-orange-500"} />
      </div>
      <div>
        <Websitemaincomponent
          title="Homepage"
          status="Draft"
          sections={sections}
          onPreview={preview}
          onCopy={copyContent}
          onEdit={() => copyRef.current?.focus()}
        />
      </div>
      <div className="my-4 rounded-2xl border bg-white p-4">
        <h1 className="text-md font-bold">Sample Homepage Copy</h1>
        <div className="rounded-2xl bg-[#F9FAFB] p-4">
          <h4 className="py-3 font-bold text-gray-600">Hero Section</h4>
          <input
            ref={copyRef}
            value={hero}
            onChange={(event) => setHero(event.target.value)}
            className="w-full bg-transparent text-2xl font-bold outline-none"
          />
          <textarea
            value={heroBody}
            onChange={(event) => setHeroBody(event.target.value)}
            className="my-3 min-h-20 w-full resize-none bg-transparent text-sm font-semibold text-gray-500 outline-none"
          />
        </div>
        <div className="my-3 rounded-2xl bg-[#F9FAFB] p-4">
          <h4 className="py-3 font-bold text-gray-600">Features Section</h4>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-500">100% Electric Fleet</h3>
              <p className="text-sm font-normal text-gray-500">All deliveries made with zero emissions</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-500">Eco-Friendly Packaging</h3>
              <p className="text-sm font-normal text-gray-500">Fully compostable containers and utensils</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-500">Carbon Tracking</h3>
              <p className="text-sm font-normal text-gray-500">See your environmental impact with every order</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
