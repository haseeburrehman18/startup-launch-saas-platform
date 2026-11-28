"use client";
import React, { useState } from "react";
import { GoCreditCard } from "react-icons/go";
import { RiDownloadLine } from "react-icons/ri";
import Link from "next/link";
import { useStartup } from "./StartupProvider";
import { api } from "../lib/api";
import { apiMessage } from "../lib/format";
import { toast } from "sonner";
import { formatCurrency } from "../lib/format";
import { useCurrency } from "../lib/useCurrency";

const PLAN_COPY = {
  FREE: { name: "Free Plan", price: 0 },
  STARTER: { name: "Starter Plan", price: 39 },
  PRO: { name: "Pro Plan", price: 99 },
};

function Settingbilling() {
  const currency = useCurrency();
  const { user, reload } = useStartup();
  const [saving, setSaving] = useState(false);
  const plan = PLAN_COPY[user?.plan] || PLAN_COPY.FREE;

  async function cancel() {
    if (user?.plan === "FREE" || saving) return;
    setSaving(true);
    try {
      await api.patch("/user", { plan: "FREE" });
      await reload();
      toast.success("Subscription cancelled");
    } catch (error) {
      toast.error(apiMessage(error, "Could not cancel the subscription"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="" data-currency={currency}>
      <div className="rounded-b-2xl bg-white ">
        <div className="p-5">
          <div className="font-bold mb-4">
            <h1>Billing & Subscription</h1>
          </div>
          <div className="sm:w-full md:w-[70%] lg:w-[70%]">
            <div className="rounded-2xl bg-[#EFFEFC] border-2 border-[#D9FCF5] ">
              <div className="flex justify-between items-center p-4">
                <div>
                  <h1 className="font-bold">{plan.name}</h1>
                  <p className="text-sm text-gray-500 font-semibold">
                    Billed Monthly
                  </p>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-[#1A9A8F]">
                    {formatCurrency(plan.price, "USD", currency)}
                  </h1>
                  <p className="text-sm text-gray-500 font-semibold">/month</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-row gap-3 text-nowrap">
                  <Link
                    href="/app/Subscription"
                    className="rounded-md border border-[#23a99d] text-sm font-semibold py-2 px-3  text-[#23a99d] bg-white"
                  >
                    Change Plan
                  </Link>
                  <button
                    onClick={cancel}
                    className="border rounded-md font-semibold py-2 px-3 text-sm text-[#424649] bg-white"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            </div>
            <div className="my-3">
              <h1 className="font-bold my-4">Payment Method</h1>
              <div className="p-4 flex justify-between items-center border border-gray-200 rounded-2xl">
                <div className="p-1 flex gap-3 ">
                  <span className="rounded-sm p-3 bg-[#F3F4F6] font-extrabold text-lg">
                    <GoCreditCard />
                  </span>
                  <div className="">
                    <p className="text-sm font-bold text-nowrap">
                      4545 3535 5353 3535
                    </p>
                    <p className="text-sm font-semibold text-gray-400">
                      Expires 12/25
                    </p>
                  </div>
                </div>
                <div>
                  <button className="text-[#434f65] font-semibold rounded-sm sm:flex-row py-1.5 px-2.5 bg-[#F3F4F6] mb-1 text-sm">
                    Update
                  </button>
                </div>
              </div>
            </div>
            <div>
              <h1 className="font-bold my-4">Billing History</h1>
              <div className="flex justify-between items-center p-3 rounded-2xl bg-[#f4f7fa]">
                <div>
                  <h1 className="font-bold">Jan 1, 2024</h1>
                  <p className="text-sm text-gray-400 font-semibold">{formatCurrency(49, "USD", currency)}</p>
                </div>
                <div className="flex gap-3 items-center">
                  <p className="text-sm rounded-md py-1 px-1.5 text-[#15814C] font-semibold bg-[#F0FDF4]">
                    Paid
                  </p>
                  <p className="text-[#15814C]">
                    <RiDownloadLine />
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-2xl bg-[#f3f6f9] my-4">
                <div>
                  <h1 className="font-bold">Dec 1, 2023</h1>
                  <p className="text-sm text-gray-400 font-semibold">{formatCurrency(49, "USD", currency)}</p>
                </div>
                <div className="flex gap-3 items-center">
                  <p className="text-sm rounded-md py-1 px-1.5 text-[#15814C] font-semibold bg-[#F0FDF4]">
                    Paid
                  </p>
                  <p className="text-[#15814C]">
                    <RiDownloadLine />
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 rounded-2xl bg-[#f3f6f9]">
                <div>
                  <h1 className="font-bold">Feb 1, 2025</h1>
                  <p className="text-sm text-gray-400 font-semibold">{formatCurrency(49, "USD", currency)}</p>
                </div>
                <div className="flex gap-3 items-center">
                  <p className="text-sm rounded-md py-1 px-1.5 text-[#15814C] font-semibold bg-[#F0FDF4]">
                    Paid
                  </p>
                  <p className="text-[#15814C]">
                    <RiDownloadLine />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settingbilling;
