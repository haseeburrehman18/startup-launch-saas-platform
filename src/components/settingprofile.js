"use client";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import React, { useEffect, useRef, useState } from "react";
import { useStartup } from "./StartupProvider";
import { api } from "../lib/api";
import { apiMessage } from "../lib/format";
import { toast } from "sonner";
import { readAvatar, saveAvatar } from "../lib/clientActions";

function splitName(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return {
    first: parts[0] || "",
    last: parts.slice(1).join(" "),
  };
}

function Settingprofile() {
  const { user, reload } = useStartup();
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    bio: "",
  });
  const [saving, setSaving] = useState(false);
  const [avatar, setAvatar] = useState("");
  const fileRef = useRef(null);

  useEffect(() => {
    setAvatar(readAvatar());
  }, []);

  useEffect(() => {
    const name = splitName(user?.name || "");
    setForm({
      first: name.first,
      last: name.last,
      email: user?.email || "",
      phone: user?.phoneNumber || "",
      bio: user?.bio || "",
    });
  }, [user]);

  const initials =
    `${form.first.charAt(0)}${form.last.charAt(0) || form.first.charAt(1) || ""}`
      .toUpperCase() || "U";

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function save() {
    const name = `${form.first} ${form.last}`.trim();
    if (!name || !form.email) {
      toast.error("Name and email are required");
      return;
    }
    setSaving(true);
    try {
      await api.patch("/user", {
        name,
        email: form.email,
        phoneNumber: form.phone,
        bio: form.bio,
      });
      await reload();
      toast.success("Profile saved");
    } catch (error) {
      toast.error(apiMessage(error, "Could not save your profile"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="">
      <div className="rounded-b-2xl bg-white ">
        <div className="p-5">
          <div>
            <h1 className="font-bold">Profile Information</h1>
            <div className="p-3 flex gap-3 items-center">
              <div className="rounded-full bg-[#0DB7BA] p-4 h-23 w-23 flex justify-center items-center overflow-hidden font-bold text-white text-2xl">
                {avatar ? (
                  <img src={avatar} alt="" className="h-full w-full object-cover" />
                ) : (
                  initials
                )}
              </div>
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/gif,image/webp"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    if (!file) return;
                    if (file.size > 2 * 1024 * 1024) {
                      toast.error("Photo must be 2MB or smaller");
                      return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => {
                      const result = String(reader.result || "");
                      saveAvatar(result);
                      setAvatar(result);
                      toast.success("Photo updated");
                    };
                    reader.readAsDataURL(file);
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="text-[#434f65] font-semibold rounded-sm p-1.5 bg-[#F3F4F6] mb-1 text-sm"
                >
                  Change Photo
                </button>
                <p className="text-sm text-gray-500">
                  JPG, PNG or GIF. Max size 2MB.
                </p>
              </div>
            </div>
            <div className="sm:w-full md:w-[70%] lg:w-[70%]">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="font-semibold text-[#374160] text-sm">
                    First Name
                  </Label>
                  <Input
                    className="mt-1"
                    name="first"
                    value={form.first}
                    onChange={update}
                  />
                </div>
                <div>
                  <Label className="font-semibold text-[#374160] text-sm">
                    Last Name
                  </Label>
                  <Input
                    className="mt-1"
                    name="last"
                    value={form.last}
                    onChange={update}
                  />
                </div>
              </div>
              <div className="my-4">
                <Label className="font-semibold text-[#374160] text-sm">
                  Email
                </Label>
                <Input
                  type="email"
                  className="mt-1"
                  name="email"
                  value={form.email}
                  onChange={update}
                />
              </div>
              <div className="my-4">
                <Label className="font-semibold text-[#374160] text-sm">
                  Phone
                </Label>
                <Input
                  type="contact"
                  className="mt-1"
                  name="phone"
                  value={form.phone}
                  onChange={update}
                />
              </div>
              <div className="my-4">
                <Label className="font-semibold text-[#374160] text-sm">
                  Bio
                </Label>
                <Input
                  className="h-25 mt-1"
                  type="text"
                  name="bio"
                  value={form.bio}
                  onChange={update}
                />
              </div>
              <div className="p-3">
                <button
                  onClick={save}
                  disabled={saving}
                  className="rounded-xl py-3 px-5 text-sm text-white font-semibold bg-linear-to-r from-[#4dbea9] to-[#07dfe2]"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settingprofile;
