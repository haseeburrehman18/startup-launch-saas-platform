export function apiMessage(error, fallback = "Request failed") {
  const message = error?.response?.data?.message;
  if (Array.isArray(message)) return message.join(", ");
  return message || error?.message || fallback;
}

export function money(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1000) return `${sign}$${Math.round(abs).toLocaleString()}`;
  return `${sign}$${abs.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

export function barWidth(amount, max) {
  const value = Number(amount);
  const top = Number(max);
  if (!Number.isFinite(value) || !Number.isFinite(top) || top <= 0) return "0%";
  return `${Math.min(100, Math.round((value / top) * 100))}%`;
}

export const ACTIVE_STARTUP_KEY = "activeStartupId";

const INDUSTRY_LABELS = {
  technology: "Technology",
  healthcare: "Healthcare",
  finance: "Finance",
  "e-commerce": "E-Commerce",
  education: "Education",
  "food-and-beverage": "Food & Beverage",
  logistics: "Logistics",
  "real-estate": "Real Estate",
  other: "Other",
};

export function industryLabel(value) {
  if (!value) return "—";
  return INDUSTRY_LABELS[value] || value;
}

export function industryValue(labelOrValue) {
  if (!labelOrValue) return "";
  if (INDUSTRY_LABELS[labelOrValue]) return labelOrValue;
  const match = Object.entries(INDUSTRY_LABELS).find(
    ([, label]) =>
      label.toLowerCase() === String(labelOrValue).trim().toLowerCase(),
  );
  return match ? match[0] : String(labelOrValue).trim();
}
