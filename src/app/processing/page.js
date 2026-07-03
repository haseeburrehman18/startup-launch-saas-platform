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
import React, { useEffect, useState } from "react";
import CircularProgress from "../../components/circularprogress";
import BackgroundParticles from "../../components/BackgroundParticles";
import { useRouter } from "next/navigation";


function Page() {
  const [counter, setCounter] = useState(0);

  const list = [
    { text: "Validating Idea", icon: <Search /> },
    { text: "Creating Business Model", icon: <LucideFileText /> },
    { text: "Designing Brand", icon: <PaletteIcon /> },
    { text: "Building Financial Plan", icon: <ChartLine /> },
    { text: "Structuring Website", icon: <Layout /> },
    { text: "Planning Marketing", icon: <Megaphone /> },
    { text: "Preparing Growth Strategy", icon: <LucideRocket /> },
  ];
  const router =useRouter()

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          router.push('/admin/Overview')
          return 100;
        }
       
        return prev + 1;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  const activeStep = Math.min(
    Math.floor(counter / (100 / list.length)),
    list.length - 1,
  );

  return (
    <div className=" w-full min-h-screen relative overflow-hidden bg-linear-to-br from-indigo-950 via-purple-900 to-indigo-900">
      <BackgroundParticles />

      <div className="absolute left-10 top-28">
        <div className="flex flex-col">
          {list.map((item, index) => {
            const completed = index < activeStep;
            const active = index === activeStep;

            return (
              <div key={item.text} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`
            h-16 w-16 rounded-full flex items-center justify-center
            transition-all duration-700 shrink-0
            ${completed
                        ? "bg-green-400 text-white animate-pulse shadow-[0_0_35px_#0FD772]"
                        : active
                          ? "bg-cyan-400 text-white shadow-[0_0_35px_#22d3ee] animate-pulse ring-3  ring-offset-2"
                          : "bg-[#614986] text-gray-300"
                      }
          `}
                  >
                    <div className="relative h-16 w-16 rounded-full flex items-center justify-center">
                      <div
                        className={`transition-all duration-300 ${completed ? "opacity-0 scale-50" : "opacity-100 scale-100"
                          }`}
                      >
                        {item.icon}
                      </div>

                      <Check
                        size={28}
                        className={`absolute text-white transition-all duration-500 ease-out ${completed
                            ? "opacity-100 scale-100 rotate-0"
                            : "opacity-0 scale-50 -rotate-90"
                          }`}
                      />
                    </div>
                  </div>

                  {index !== list.length - 1 && (
                    <div
                      className={`w-1 h-8 ${completed ? "bg-green-400" : "bg-white/20"
                        }`}
                    />
                  )}
                </div>

                <div className="h-16 flex items-center">
                  <h3
                    className={`font-semibold text-sm whitespace-nowrap ${completed || active ? "text-white" : "text-gray-500"
                      }`}
                  >
                    {item.text}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className=" flex flex-col justify-center items-center p-4">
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

        <p className="text-gray-300">{list[activeStep]?.text}...</p>

        <CircularProgress percentage={counter} />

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
