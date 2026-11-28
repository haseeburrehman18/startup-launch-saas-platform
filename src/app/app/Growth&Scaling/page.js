"use client";
import React from "react";
import Growthyears from "../../../components/growthyears";
import Keygrowthlevers from "../../../components/keygrowthlevers";
import Keyperformanceindicators from "../../../components/keyperformanceindicators";
import Riskmitigationstrategies from "../../../components/riskmitigationstrategies";
import Scalingbyphases from "../../../components/scalingbyphases";
import { StartupGate } from "../../../components/StartupProvider";
import { money } from "../../../lib/format";
import { useCurrency } from "../../../lib/useCurrency";

function metric(group, index) {
  return group?.metrics?.[index] || {};
}

function GrowthPage({ plan }) {
  const currency = useCurrency();
  const trajectory = plan?.trajectory || [];
  const levers = plan?.levers || [];
  const kpis = plan?.kpis || [];
  const phases = plan?.phases || [];
  const risks = plan?.risks || [];

  return (
    <div className="p-5 bg-gray-100 min-h-screen" data-currency={currency}>
      <div className="rounded-2xl border-2 bg-[#FBF4FD] p-5 my-5 border-[#EDDCFF]">
        <h1 className="font-bold text-xl my-2">3-Year Growth Trajectory</h1>
        {trajectory.length === 0 && (
          <p className="text-sm text-gray-500">
            Growth figures will appear after this plan is generated.
          </p>
        )}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {trajectory.map((year) => (
            <Growthyears
              key={year.year}
              yearname={`Year ${year.year}`}
              revenueamnt={money(year.revenue, currency)}
              tcustomers={Number(year.customers || 0).toLocaleString()}
              tcities={year.cities}
            />
          ))}
        </div>
      </div>
      <div className="rounded-2xl border-2 bg-white p-5 my-5">
        <h1 className="font-bold text-xl my-2">Key Growth Levers</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {levers.map((lever) => (
            <Keygrowthlevers
              key={lever.title}
              title={lever.title}
              impact={lever.impact}
              description={lever.description}
              actionItems={lever.actionItems || []}
            />
          ))}
        </div>
      </div>
      <div className="rounded-2xl border-2 bg-white p-5 my-5">
        <h1 className="font-bold text-xl my-2">
          Key Performance Indicators(KPIs)
        </h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {kpis.map((group) => (
            <Keyperformanceindicators
              key={group.category}
              title={group.category}
              h1={metric(group, 0).name}
              current1={metric(group, 0).current}
              target1={metric(group, 0).target}
              h2={metric(group, 1).name}
              current2={metric(group, 1).current}
              target2={metric(group, 1).target}
              h3={metric(group, 2).name}
              current3={metric(group, 2).current}
              target3={metric(group, 2).target}
            />
          ))}
        </div>
      </div>
      <div className="rounded-2xl border-2 bg-white p-5 my-5">
        <h1 className="font-bold text-xl my-2"> Scaling Strategy by Phase</h1>
        <div className="grid sm:grid-cols-1 md:grid-rows-2 lg:grid-rows-4 gap-3">
          {phases.map((phase) => {
            const objectives = phase.keyObjectives || [];
            return (
              <Scalingbyphases
                key={phase.name}
                phase={
                  phase.months ? `${phase.name} (${phase.months})` : phase.name
                }
                description={phase.objective}
                investmentprice={money(phase.investment, currency)}
                t1={objectives[0]}
                t2={objectives[1]}
                t3={objectives[2]}
                t4={objectives[3]}
              />
            );
          })}
        </div>
      </div>
      <div className="rounded-2xl border-2 bg-white p-5 my-5">
        <h1 className="font-bold text-xl my-2">Risk Mitigation Strategies</h1>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {risks.map((risk) => (
            <Riskmitigationstrategies
              key={risk.description}
              description={risk.description}
              severity={risk.severity}
              mitigation={risk.mitigation}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function page() {
  return (
    <StartupGate>
      {({ startup }) => <GrowthPage plan={startup.growthPlan} />}
    </StartupGate>
  );
}

export default page;
