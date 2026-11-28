"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useState } from "react";
import { FaDownload } from "react-icons/fa6";
import { RiDownloadLine, RiRefreshLine } from "react-icons/ri";
import { IoCheckmarkCircle } from "react-icons/io5";
import { FiEdit3 } from "react-icons/fi";
import { RiLeafLine } from "react-icons/ri";
import { GoShieldCheck } from "react-icons/go";
import { IoFlashOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { StartupGate } from "@/components/StartupProvider";
import { api } from "@/lib/api";
import { apiMessage } from "@/lib/format";
import { copyText, downloadText } from "@/lib/clientActions";
import { generateStartup } from "@/lib/actions/auth";
import { toast } from "sonner";

const voiceIcons = [
  { icon: <RiLeafLine />, color: "from-green-500" },
  { icon: <GoShieldCheck />, color: "from-teal-500" },
  { icon: <IoFlashOutline />, color: "from-cyan-500" },
  { icon: <FaRegHeart />, color: "from-pink-500" },
];

function BrandPage({ startup, reload }) {
  const brand = startup.brand;
  const options = brand?.nameOptions || [];
  const [selected, setSelected] = useState(brand?.selectedName || options[0]?.name);
  const [busy, setBusy] = useState("");

  async function chooseName(name) {
    setSelected(name);
    try {
      await api.patch(`/startups/${startup.id}/brand/select-name`, { name });
      toast.success(`${name} selected`);
    } catch (error) {
      toast.error(apiMessage(error, "Could not save the brand name"));
    }
  }

  async function regenerate(label) {
    setBusy(label);
    const result = await generateStartup(startup.id, "brand");
    setBusy("");
    if (!result.success) {
      toast.error(result.message || "Could not regenerate the brand");
      return;
    }
    await reload();
    toast.success("Brand updated");
  }

  function downloadKit() {
    if (!brand) {
      toast.error("Generate a brand before downloading the kit");
      return;
    }
    const lines = [
      `Selected name: ${selected || brand.selectedName || ""}`,
      `Font: ${brand.fontFamily || ""}`,
      `Primary: ${brand.colorPrimary || ""}`,
      `Secondary: ${brand.colorSecondary || ""}`,
      `Accent: ${brand.colorAccent || ""}`,
      `Dark: ${brand.colorDark || ""}`,
      `Light: ${brand.colorLight || ""}`,
      `Voice: ${(brand.voiceTags || []).join(", ")}`,
      `Light logo: ${brand.logoLightUrl || ""}`,
      `Dark logo: ${brand.logoDarkUrl || ""}`,
      ...(options || []).map((item) => `${item.name}: ${item.tagline || ""}`),
    ];
    downloadText("brand-kit.txt", lines.filter(Boolean).join("\n"));
    toast.success("Brand kit downloaded");
  }

  async function customize() {
    const summary = [
      selected || brand?.selectedName,
      brand?.fontFamily,
      brand?.colorPrimary,
      brand?.colorSecondary,
      brand?.colorAccent,
    ]
      .filter(Boolean)
      .join("\n");
    if (!summary) {
      toast.error("Generate a brand before customizing it");
      return;
    }
    await copyText(summary);
    toast.success("Brand details copied");
  }

  const brandname = options.map((item) => ({
    title: item.name,
    desc: item.tagline,
    active: item.name === selected,
  }));

  const color = [
    { text: "Primary", color: brand?.colorPrimary },
    { text: "Secondary", color: brand?.colorSecondary },
    { text: "Accent", color: brand?.colorAccent },
    { text: "Dark", color: brand?.colorDark },
    { text: "Light", color: brand?.colorLight },
  ].filter((item) => item.color);

  const BrandVioce = (brand?.voiceTags || []).map((text, index) => ({
    text,
    icon: voiceIcons[index % voiceIcons.length].icon,
    color: voiceIcons[index % voiceIcons.length].color,
  }));

  const BrandApp = (brand?.applications || []).map((item) => ({
    img: item.imageUrl || "/images/img1.jpg",
    title: item.title,
    desc: item.description,
  }));

  return (
    <div className="min-h-screen w-full bg-gray-50 p-5 sm:p-8 ">
      <div className="flex justify-end items-center mb-8 flex-wrap">
        <div className="flex md:block justify-end items-end mt-7 sm:mt-0 w-full md:w-auto  ">
          <button type="button" onClick={downloadKit} className="cursor-pointer  bg-linear-to-r p-4 gap-3 from-teal-500 to-cyan-500 rounded-2xl font-semibold text-white flex justify-center items-center">
            <RiDownloadLine />
            Download Brand kit
          </button>
        </div>
      </div>

      <Card className={"mt-4 mb-6 p-6 rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl font-bold text-gray-900 mb-3 "}>
            Brand Name Options
          </CardTitle>
        </CardHeader>
        <CardContent className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 "}>
          {brandname.map((item, idx) => (
            <Card
              key={idx}
              onClick={() => chooseName(item.title)}
              className={`py-5  sm:p-6  cursor-pointer  transition-all  border-2 border-gray-200 ease-in-out   ${item.active ? "bg-teal-50  border-teal-500  " : "   hover:border-teal-300"}`}
            >
              <CardHeader>
                <CardTitle className={"text-xl font-bold text-gray-900 mb-2 "}>
                  {item.title}
                </CardTitle>
                <CardDescription>{item.desc}</CardDescription>
                <CardAction>
                  {item.active && (
                    <IoCheckmarkCircle className="text-teal-500 size-6" />
                  )}
                </CardAction>
              </CardHeader>
            </Card>
          ))}
        </CardContent>
        <CardFooter className={"border-0 bg-white"}>
          <button type="button" disabled={Boolean(busy)} onClick={() => regenerate("names")} className="whitespace-nowrap text-teal-500 px-4 py-2 font-medium transition-all cursor-pointer flex justify-between items-center gap-2 hover:bg-teal-50 rounded-lg">
            <RiRefreshLine />
            {busy === "names" ? "Generating..." : "Generate More Options"}
          </button>
        </CardFooter>
      </Card>

      <Card className={"mt-4 mb-6 p-6 rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl font-bold text-gray-900 mb-3 "}>
            Logo Design
          </CardTitle>
        </CardHeader>
        <CardContent className={"grid  sm:grid-cols-2 gap-4 "}>
          <Card className={`p-6 bg-linear-to-br from-gray-50 to-white    `}>
            <CardHeader>
              <CardTitle className={"text-xl font-bold text-gray-900 mb-2 "}>
                Light Background
              </CardTitle>
            </CardHeader>

            <CardContent>
                      <div className="rounded-xl p-6 sm:p-12 shadow-inner bg-white flex justify-center items-center">           
         <img src={brand?.logoLightUrl || "/images/light-Logo.jpg"}  className="max-h-48 max-w-full object-contain"></img>

              </div>
            </CardContent>
          </Card>

          <Card
            className={`p-6 bg-linear-to-br from-gray-800 to-gray-900   `}
          >
            <CardHeader>
              <CardTitle className={"text-xl font-semibold text-white mb-2 "}>
                Dark Background
              </CardTitle>
            </CardHeader>
            <CardContent>
<div className="rounded-xl p-6 sm:p-12 shadow-inner bg-gray-900 flex justify-center items-center">         <img src={brand?.logoDarkUrl || "/images/dark-logo.jpg"}  className="max-h-48 max-w-full object-contain"></img>
              </div>
            </CardContent>
          </Card>
        </CardContent>
        <CardFooter className={"border-0 bg-white gap-5 flex-wrap"}>
          <button type="button" disabled={Boolean(busy)} onClick={() => regenerate("logo")} className="text-gray-900 px-4 py-2 font-medium transition-all ease-in-out cursor-pointer flex justify-between items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
            <RiRefreshLine />
            {busy === "logo" ? "Regenerating..." : "Regenerate Logo"}
          </button>

          <button type="button" onClick={customize} className="text-gray-900 px-4 py-2 font-medium transition-all ease-in-out cursor-pointer flex justify-between items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
            <FiEdit3 />
            Customize
          </button>
        </CardFooter>
      </Card>

      <Card className={"mt-4 mb-6 p-6 rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl font-bold text-gray-900 mb-3 "}>
            Color Palette
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
            {color.map((item, idx) => (
              <div
                key={idx}
                className="justify-center flex items-center flex-col gap-2"
              >
                <button
                  type="button"
                  aria-label={`Copy ${item.text} color`}
                  onClick={() => {
                    copyText(item.color).then(() => toast.success(`${item.color} copied`));
                  }}
                  className="rounded-xl h-22 w-22 sm:h-32 sm:w-32 hover:scale-105 transition-transform shadow-md ease-in"
                  style={{ backgroundColor: item.color }}
                />
                <h2 className="text-sm font-semibold">{item.text}</h2>
                <p className="text-xs font-mono  text-gray-600">{item.color}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className={"mt-4 mb-6  py-6 px-3 sm:p-6 rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl whitespace-nowrap font-bold text-gray-900 mb-3 "}>
            Brand Voice & Personality
          </CardTitle>
        </CardHeader>

        <CardContent className={"grid-cols-2 sm:grid-cols-4 grid gap-4"}>
          {BrandVioce.map((item, idx) => (
            <div key={idx} className=" py-6 px-3 sm:p-6 bg-gray-50 rounded-xl text-center">
              <div
                className={`w-16 h-16 text-white text-2xl bg-linear-to-br ${item.color}  to-white rounded-full flex items-center justify-center mx-auto mb-4`}
              >
                {item.icon}
              </div>

              <h3 className="font-bold text-gray-900">{item.text}</h3>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className={"mt-4 mb-6 py-6 px-3 sm:p-6  rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl font-bold text-gray-900 mb-3 "}>
            Typography
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="rounded-xl bg-gray-50  py-6 px-3 sm:p-6 space-y-3">
            <div className=" flex justify-between items-center mb-4">
              <h3 className="text-gray-900 font-semibold ">Primary Font</h3>
              <span className="text-sm  text-gray-600">{brand?.fontFamily || "—"}</span>
            </div>

            <h1 className="text-xl  whitespace-nowrap sm:text-4xl text-gray-900 font-bold">
              The quick brown fox
            </h1>
            <h2 className="text-lg sm:text-2xl text-gray-800 font-semibold">
              The quick brown fox
            </h2>
            <h3 className="text-sm sm:text-lg text-gray-700 ">The quick brown fox</h3>
            <h4 className="text-xs sm:text-sm text-gray-600 ">The quick brown fox</h4>
          </div>
        </CardContent>
      </Card>

      <Card className={"mt-4 mb-6 py-6 px-3 sm:p-6  rounded-2xl"}>
        <CardHeader>
          <CardTitle className={"text-xl font-bold text-gray-900 mb-3 "}>
            Brand Applications
          </CardTitle>
        </CardHeader>

        <CardContent className={"grid-cols-1 sm:grid-cols-2 md:grid-cols-3 grid gap-4 "}>
          {BrandApp.map((item, idx) => (
            <div key={idx} className="p-6 bg-gray-50 rounded-xl ">
              <div className="aspect-video rounded-lg bg-white shadow-md flex justify-center items-center mb-4">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  src={item.img}
                ></img>
              </div>

              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600"> {item.desc}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Page() {
  return (
    <StartupGate>
      {({ startup, reload }) => <BrandPage startup={startup} reload={reload} />}
    </StartupGate>
  );
}