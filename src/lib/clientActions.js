"use client";

import { logout } from "./actions/auth";
import { ACTIVE_STARTUP_KEY } from "./format";

const AVATAR_KEY = "xorvia-avatar";
const NOTES_KEY = "xorvia-notifications";
const CARD_KEY = "xorvia-payment";

export function downloadText(filename, text, type = "text/plain;charset=utf-8") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function openPrintable(title, bodyHtml) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
    <style>
      body{font-family:Inter,Arial,sans-serif;color:#111827;padding:40px;line-height:1.5}
      h1{font-size:28px;margin:0 0 8px} h2{font-size:18px;margin:28px 0 8px}
      p{margin:0 0 10px} li{margin:4px 0}
    </style></head><body>
    <h1>${escapeHtml(title)}</h1>${bodyHtml}
    <script>window.onload=function(){window.print()}<\/script>
    </body></html>`;

  const popup = window.open("", "_blank", "noopener,noreferrer");
  if (!popup) {
    downloadText(`${title}.html`, html, "text/html;charset=utf-8");
    return false;
  }
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
  return true;
}

export async function copyText(text) {
  await navigator.clipboard.writeText(text);
}

export function readAvatar() {
  try {
    return localStorage.getItem(AVATAR_KEY) || "";
  } catch {
    return "";
  }
}

export function saveAvatar(dataUrl) {
  localStorage.setItem(AVATAR_KEY, dataUrl);
  window.dispatchEvent(new Event("xorvia-avatar"));
}

export function readNotifications() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTES_KEY) || "{}");
    return {
      email: saved.email !== false,
      marketing: Boolean(saved.marketing),
      reports: saved.reports !== false,
    };
  } catch {
    return { email: true, marketing: false, reports: true };
  }
}

export function saveNotifications(value) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(value));
}

export function readPayment() {
  try {
    return JSON.parse(localStorage.getItem(CARD_KEY) || "null");
  } catch {
    return null;
  }
}

export function savePayment(value) {
  localStorage.setItem(CARD_KEY, JSON.stringify(value));
}

export function readStartupExtra(id) {
  if (!id) return { website: "", location: "" };
  try {
    return {
      website: "",
      location: "",
      ...JSON.parse(localStorage.getItem(`xorvia-startup-extra:${id}`) || "{}"),
    };
  } catch {
    return { website: "", location: "" };
  }
}

export function saveStartupExtra(id, value) {
  if (!id) return;
  localStorage.setItem(`xorvia-startup-extra:${id}`, JSON.stringify(value));
}

export async function signOutToHome() {
  try {
    await logout();
  } catch {
    document.cookie = "accessToken=; Max-Age=0; path=/";
  }
  try {
    localStorage.removeItem(ACTIVE_STARTUP_KEY);
  } catch {
    // Storage can be unavailable in private browsing.
  }
  window.location.replace("/");
}
