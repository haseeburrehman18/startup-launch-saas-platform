"use client";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { useStartup } from "./StartupProvider";
import { api } from "../lib/api";
import { apiMessage, industryLabel, industryValue } from "../lib/format";
import { toast } from "sonner";
import Link from "next/link";
import PageLoader from "./PageLoader";
import { readStartupExtra, saveStartupExtra } from "../lib/clientActions";

const INDUSTRIES = [
  "technology",
  "healthcare",
  "finance",
  "e-commerce",
  "education",
  "food-and-beverage",
  "logistics",
  "real-estate",
  "other",
];

function Settingstartupdetails() {
  const { startup, loading, reload } = useStartup();
  const [form, setForm] = useState({
    name: "",
    industry: "",
    description: "",
    targetMarket: "",
    website: "",
    location: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const extra = readStartupExtra(startup?.id);
    setForm((current) => ({
      ...current,
      name: startup?.name || "",
      industry: startup?.industry ? industryLabel(startup.industry) : "",
      description: startup?.description || "",
      targetMarket: startup?.targetMarket || "",
      website: extra.website || "",
      location: extra.location || "",
    }));
  }, [startup]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function save() {
    if (!startup?.id) {
      toast.error("Create a startup before saving these details");
      return;
    }
    const industry = industryValue(form.industry);
    if (!INDUSTRIES.includes(industry)) {
      toast.error("Use an industry such as Technology, Healthcare, or Other");
      return;
    }
    setSaving(true);
    try {
      await api.patch(`/startup/${startup.id}`, {
        name: form.name,
        industry,
        description: form.description,
        targetMarket: form.targetMarket,
        budgetRange: startup.budgetRange,
      });
      saveStartupExtra(startup.id, {
        website: form.website,
        location: form.location,
      });
      await reload();
      toast.success("Startup details saved");
    } catch (error) {
      toast.error(apiMessage(error, "Could not update startup details"));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <PageLoader label="Loading your startup..." />;
  }

  if (!startup) {
    return (
      <div className="m-5 rounded-2xl border border-teal-100 bg-white p-8 text-center shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">No startup details yet</h2>
        <p className="mt-2 text-sm text-gray-500">Create a startup first, then you can edit its details here.</p>
        <Link href="/main" className="mt-5 inline-flex rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700">Create your startup</Link>
      </div>
    );
  }

  return (
    <div className="">
      <div className="rounded-b-2xl bg-white ">
        <div className="p-5">
          <div className="font-bold mb-4">
            <h1>Startup Details</h1>
          </div>
          <div className="sm:w-full md:w-[70%] lg:w-[70%]">
            <div className="">
              <div>
                <Label className="font-semibold text-[#374160] text-sm">
                  Student Name
                </Label>
                <Input
                  className="mt-1"
                  name="name"
                  value={form.name}
                  onChange={update}
                />
              </div>
            </div>
            <div className="my-4">
              <Label className="font-semibold text-[#374160] text-sm">
                Industry
              </Label>
              <Input
                type="email"
                className="mt-1"
                name="industry"
                value={form.industry}
                onChange={update}
              />
            </div>
            <div className="my-4">
              <Label className="font-semibold text-[#374160] text-sm">
                Description
              </Label>
              <Input
                className="h-25 mt-1"
                type="text"
                name="description"
                value={form.description}
                onChange={update}
              />
            </div>
            <div className="my-4">
              <Label className="font-semibold text-[#374160] text-sm">
                Target Market
              </Label>
              <Input
                type="contact"
                className="mt-1"
                name="targetMarket"
                value={form.targetMarket}
                onChange={update}
              />
            </div>
            <div className="my-4">
              <Label className="font-semibold text-[#374160] text-sm">
                Website
              </Label>
              <Input
                type="link"
                className="mt-1"
                name="website"
                value={form.website}
                onChange={update}
                palceholder="Add a link of your profile"
              />
            </div>
            <div className="my-4">
              <Label className="font-semibold text-[#374160] text-sm">
                Location
              </Label>
              <Input
                type="location"
                required
                className="mt-1"
                name="location"
                value={form.location}
                onChange={update}
              />
            </div>
            <div className="p-3">
              <button
                onClick={save}
                disabled={saving}
                className="rounded-xl py-3 px-5 text-sm text-white font-semibold bg-linear-to-r from-[#4dbea9] to-[#07dfe2]"
              >
                {saving ? "Saving..." : "Update Startup Info"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settingstartupdetails;
