"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";
import { ACTIVE_STARTUP_KEY, apiMessage } from "../lib/format";

const StartupContext = createContext(null);

export function StartupProvider({ children }) {
  const [user, setUser] = useState(null);
  const [startups, setStartups] = useState([]);
  const [startup, setStartup] = useState(null);
  const [validation, setValidation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async (preferredId) => {
    setLoading(true);
    setError("");
    try {
      const [userRes, listRes] = await Promise.all([
        api.get("/user"),
        api.get("/startup"),
      ]);
      const list = Array.isArray(listRes.data) ? listRes.data : [];
      setUser(userRes.data);
      setStartups(list);

      const fromUrl =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("startupId")
          : null;
      const saved =
        preferredId ||
        fromUrl ||
        (typeof window !== "undefined"
          ? localStorage.getItem(ACTIVE_STARTUP_KEY)
          : null);
      const chosen = saved
        ? list.find((item) => item.id === saved) || { id: saved }
        : list[list.length - 1];

      if (!chosen?.id) {
        setStartup(null);
        setValidation(null);
        return;
      }

      localStorage.setItem(ACTIVE_STARTUP_KEY, chosen.id);
      const detail = await api.get(`/startup/${chosen.id}/detail`);
      setStartup(detail.data);

      try {
        const report = await api.get(
          `/startups/${chosen.id}/idea-validation`,
        );
        setValidation(report.data);
      } catch (reportError) {
        if (reportError.response?.status === 404) {
          setValidation(detail.data?.validationReport || null);
        } else {
          throw reportError;
        }
      }
    } catch (loadError) {
      if (
        loadError.response?.status === 401 &&
        typeof window !== "undefined"
      ) {
        window.location.href = "/auth/Login";
        return;
      }
      setError(apiMessage(loadError, "Could not load your startup"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return (
    <StartupContext.Provider
      value={{ user, startups, startup, validation, loading, error, reload }}
    >
      {children}
    </StartupContext.Provider>
  );
}

export function useStartup() {
  const value = useContext(StartupContext);
  if (!value) {
    throw new Error("useStartup must be used inside StartupProvider");
  }
  return value;
}

export function StartupGate({ children }) {
  const value = useStartup();
  if (value.loading) {
    return <div className="p-6 text-sm text-gray-500">Loading your startup...</div>;
  }
  if (value.error) {
    return <div className="p-6 text-sm text-red-600">{value.error}</div>;
  }
  if (!value.startup) {
    return (
      <div className="p-6 text-sm text-gray-500">
        Create a startup to see these details.
      </div>
    );
  }
  return typeof children === "function" ? children(value) : children;
}
