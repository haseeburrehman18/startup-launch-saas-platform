"use client";

import {
  ChartLine,
  Clock,
  Layout,
  LucideFileText,
  LucideRocket,
  Megaphone,
  PaletteIcon,
  Search,
  Check,
} from "lucide-react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import CircularProgress from "../../../components/circularprogress";
import BackgroundParticles from "../../../components/BackgroundParticles";
import { useParams, useRouter } from "next/navigation";
import { generateStartup } from "../../../lib/actions/auth";
import { ACTIVE_STARTUP_KEY } from "../../../lib/format";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

const modules = [
  {
    key: "ideaValidation",
    text: "Validating Idea",
    icon: <Search />,
    slug: "idea-validation",
  },
  {
    key: "businessPlan",
    text: "Creating Business Model",
    icon: <LucideFileText />,
    slug: "business-plan",
  },
  {
    key: "brand",
    text: "Designing Brand",
    icon: <PaletteIcon />,
    slug: "brand",
  },
  {
    key: "financials",
    text: "Building Financial Plan",
    icon: <ChartLine />,
    slug: "financials",
  },
  {
    key: "website",
    text: "Structuring Website",
    icon: <Layout />,
    slug: null,
  },
  {
    key: "marketing",
    text: "Planning Marketing",
    icon: <Megaphone />,
    slug: "marketing",
  },
  {
    key: "growthPlan",
    text: "Preparing Growth Strategy",
    icon: <LucideRocket />,
    slug: "growth-plan",
  },
  {
    key: "launchPlan",
    text: "Preparing Launch Roadmap",
    icon: <LucideRocket />,
    slug: "launch-plan",
  },
];

const initialStatuses = Object.fromEntries(
  modules.map(({ key }) => [key, "pending"]),
);

function getModuleKey(value) {
  const normalized = String(value || "")
    .replace(/[-_]/g, "")
    .toLowerCase();
  return modules.find(({ key }) => key.toLowerCase() === normalized)?.key;
}

function getEventValue(payload) {
  return payload?.data || payload?.value || payload;
}

function Page() {
  const { id } = useParams();
  const [statuses, setStatuses] = useState(initialStatuses);
  const [results, setResults] = useState({});
  const [connectionError, setConnectionError] = useState("");
  const startupId = Array.isArray(id) ? id[0] : id;
  const router = useRouter();

  useEffect(() => {
    const id = startupId;
    if (!id) {
      console.error(
        "[processing] Cannot start generation: startupId is missing",
      );
      return undefined;
    }

    console.log("[processing] Connecting socket", {
      url: SOCKET_URL,
      startupId: id,
    });

    const socket = io(SOCKET_URL, { transports: ["websocket"] });

    const updateModule = (payload, forcedStatus) => {
      console.log("[processing] module event", payload);
      const moduleKey = getModuleKey(
        payload?.module || payload?.moduleName || payload?.name,
      );
      if (!moduleKey) return;
      const status = forcedStatus || payload?.status;

      if (!moduleKey || !status) {
        console.warn("[processing] Ignored module event", {
          payload,
          moduleKey,
          status,
        });
        return;
      }

      setStatuses((current) => ({ ...current, [moduleKey]: status }));

      if (payload) {
        setResults((current) => ({
          ...current,
          [moduleKey]: getEventValue(payload),
        }));
      }
    };

    socket.on("connect", async () => {
      console.log("[processing] Socket connected", socket.id);
      setConnectionError("");
      socket.emit("subscribe-startup", id);
      console.log("[processing] Subscribed to startup", id);

      try {
        const result = await generateStartup(id);
        if (!result.success) {
          throw new Error(result.message || "Generation request failed");
        }
        console.log("[processing] Generation request accepted", result.data);
      } catch (error) {
        console.error("[processing] Generation request failed", error);
        setConnectionError(error.message);
      }
    });

    socket.on("connect_error", (error) => {
      console.error("[processing] Socket connection failed", error);
      setConnectionError(error.message);
    });

    socket.on("disconnect", (reason) =>
      console.warn("[processing] Socket disconnected", reason),
    );

    socket.on("module-update", (payload) => updateModule(payload));

    socket.on("generation-failed", (payload) =>
      updateModule(payload, "failed"),
    );

    socket.on("generation-done", (payload) => {
      console.log("Generation done event received:", payload);
      setResults((current) => ({
        ...current,
        generation: getEventValue(payload),
      }));
      localStorage.setItem(ACTIVE_STARTUP_KEY, id);
      setStatuses((current) =>
        Object.fromEntries(
          Object.entries(current).map(([key, status]) => [
            key,
            key === "website" || status === "failed" ? status : "completed",
          ]),
        ),
      );
      router.push(`/app/Overview?startupId=${id}`);
    });

    return () => socket.disconnect();
  }, [startupId]);

  const trackedModules = modules.filter((module) => module.slug);

  const completedCount = Object.values(statuses).filter(
    (status) => status === "completed",
  ).length;

  const counter = Math.round((completedCount / trackedModules.length) * 100);

  const activeStep = Math.min(completedCount, modules.length - 1);

  const visibleError =
    connectionError ||
    (!startupId &&
      "No startup ID was found. Open this page with a startup ID in the URL.");

  const retryModule = async (module) => {
    console.log("[processing] Retrying module", {
      startupId,
      module: module.key,
    });
    if (!module.slug) return;
    setStatuses((current) => ({ ...current, [module.key]: "generating" }));

    try {
      const result = await generateStartup(startupId, module.slug);
      if (!result.success) {
        throw new Error(result.message || "Generation request failed");
      }
      console.log("[processing] Module retry accepted", result.data);
    } catch (error) {
      console.error("[processing] Module retry failed", error);
      setStatuses((current) => ({ ...current, [module.key]: "failed" }));
      setConnectionError(error.message);
    }
  };

  return (
    <div className="w-full min-h-screen relative overflow-hidden bg-linear-to-br from-indigo-950 via-purple-900 to-indigo-900">
      <BackgroundParticles />

      <div className="absolute left-10 top-28">
        <div className="flex flex-col">
          {modules.map((item, index) => {
            const status = statuses[item.key];
            const completed = status === "completed";
            const failed = status === "failed";
            const active =
              status === "generating" || (!completed && index === activeStep);

            return (
              <div key={item.text} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`
                      h-16 w-16 rounded-full flex items-center justify-center
                      transition-all duration-700 shrink-0
                      ${
                        completed
                          ? "bg-green-400 text-white animate-pulse shadow-[0_0_35px_#0FD772]"
                          : failed
                            ? "bg-red-500 text-white shadow-[0_0_35px_#ef4444]"
                            : active
                              ? "bg-cyan-400 text-white shadow-[0_0_35px_#22d3ee] animate-pulse ring-3 ring-offset-2"
                              : "bg-[#614986] text-gray-300"
                      }
                    `}
                  >
                    <div className="relative h-16 w-16 rounded-full flex items-center justify-center">
                      <div
                        className={`transition-all duration-300 ${
                          completed
                            ? "opacity-0 scale-50"
                            : "opacity-100 scale-100"
                        }`}
                      >
                        {failed ? "!" : item.icon}
                      </div>

                      <Check
                        size={28}
                        className={`absolute text-white transition-all duration-500 ease-out ${
                          completed
                            ? "opacity-100 scale-100 rotate-0"
                            : "opacity-0 scale-50 -rotate-90"
                        }`}
                      />
                    </div>
                  </div>

                  {index !== modules.length - 1 && (
                    <div
                      className={`w-1 h-8 ${
                        completed ? "bg-green-400" : "bg-white/20"
                      }`}
                    />
                  )}
                </div>

                <div className="h-16 flex items-center">
                  <h3
                    className={`font-semibold text-sm whitespace-nowrap ${
                      completed || active ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {item.text}{" "}
                    {failed && <span className="text-red-300">(failed)</span>}
                    {failed && item.slug && (
                      <button
                        type="button"
                        onClick={() => retryModule(item)}
                        className="ml-3 rounded-md bg-red-400/20 px-2 py-1 text-xs text-red-200 hover:bg-red-400/40 cursor-pointer"
                      >
                        Retry
                      </button>
                    )}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-center items-center p-4">
        <div className="relative flex items-center justify-center w-52 h-52">
          {/* Background Glow */}
          <div className="absolute w-32 h-32 rounded-full bg-cyan-400/30 blur-[45px] animate-glow"></div>

          {/* Outer Ring */}
          <div className="absolute w-48 h-48 rounded-full border border-cyan-400/30 animate-spin-slow"></div>

          {/* Inner Ring */}
          <div className="absolute w-44 h-44 rounded-full border-2 border-cyan-400 shadow-[0_0_25px_rgba(14,176,189,.5)]"></div>

          {/* Orbit 1 */}
          <div className="absolute w-48 h-48 animate-spin">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_15px_#0EB0BD]"></div>
          </div>

          {/* Orbit 2 */}
          <div className="absolute w-48 h-48 animate-spin-reverse">
            <div className="absolute bottom-5 left-3 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_15px_#0EB0BD]"></div>
          </div>

          {/* Orbit 3 */}
          <div className="absolute w-48 h-48 animate-spin">
            <div className="absolute right-5 top-10 w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#0EB0BD]"></div>
          </div>

          {/* Orbit 4 */}
          <div className="absolute w-44 h-44 animate-spin-reverse">
            <div className="absolute bottom-2 right-12 w-1.5 h-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_#0EB0BD]"></div>
          </div>

          {/* Shine */}
          <div className="absolute w-28 h-28 rounded-full overflow-hidden">
            <div className="shine"></div>
          </div>

          {/* Logo */}
          <div className="relative z-20 animate-float">
            <img
              src="/images/logo.png"
              alt="logo"
              className="h-24 object-contain drop-shadow-[0_0_25px_#0EB0BD]"
            />
          </div>
        </div>

        <h1 className="font-bold text-white text-5xl pt-8 mb-4">
          Building Your Business...
        </h1>

        <p className="text-gray-300">{modules[activeStep]?.text}...</p>

        <CircularProgress percentage={counter} />

        {visibleError && (
          <p className="mt-4 max-w-xl text-center text-red-300">
            {visibleError}
          </p>
        )}

       

        <div className="flex items-center justify-center gap-4 mt-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="h-3 w-3 rounded-full bg-teal-400 animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>

        <div className="mt-10 flex gap-2 justify-center items-center">
          <Clock className="text-teal-400 size-5" />
          <span className="text-gray-400">This usually takes 2-3 minutes</span>
        </div>

        <div className="mt-10 flex gap-2 justify-center items-center">
          <p className="text-gray-400 text-sm">💡</p>
          <p className="text-gray-400 text-sm">
            Did you know? 90% of startups fail due to lack of market research
          </p>
        </div>
      </div>
    </div>
  );
}

export default Page;
