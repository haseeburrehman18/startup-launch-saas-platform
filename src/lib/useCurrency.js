"use client";

import { useSyncExternalStore } from "react";
import { getPreferredCurrency, refreshPreferredCurrency } from "./format";

function subscribe(callback) {
  window.addEventListener("preferredcurrencychange", callback);
  const onStorage = () => {
    refreshPreferredCurrency();
    callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("preferredcurrencychange", callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCurrency() {
  return useSyncExternalStore(subscribe, getPreferredCurrency, () => "USD");
}
