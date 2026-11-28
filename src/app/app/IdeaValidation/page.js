"use client";

import Ideavalidation from "../../../components/ideavalidation";
import Targetcustomer from "../../../components/ideavalidationtargetcustomer";
import Ideavalidationcomptitor from "../../../components/ideavalidationcomptitor";
import { StartupGate } from "../../../components/StartupProvider";

function IdeaValidationPage({ validation }) {
  const report = validation || {};
  const personas = report.personas || [];
  const competitors = report.competitors || [];

  return (
    <div className="bg-gray-100 min-h-screen">
      <div>
        <Ideavalidation
          score={report.score}
          grade={report.grade}
          verdictLabel={report.verdictLabel}
          marketSize={report.marketSize}
          growthRate={report.growthRate}
          targetCustomers={report.targetCustomers}
        />
      </div>
      <div className="p-5">
        <div className="p-5 rounded-2xl bg-white mb-2">
          <div className="text-lg font-bold">Target Customer Personas</div>
          {personas.length === 0 && (
            <p className="pt-4 text-sm text-gray-500">
              Personas will appear after idea validation finishes.
            </p>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personas.map((persona) => (
              <Targetcustomer
                key={persona.id || persona.name}
                title={persona.name}
                ageRange={persona.ageRange}
                incomeRange={persona.incomeRange}
                trait={persona.traits || []}
                painpointdescription={persona.painPoint}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="p-5 rounded-2xl bg-white mb-4">
          <div className="text-lg font-bold mb-4">Competitor Analysis</div>
          <Ideavalidationcomptitor competitors={competitors} />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <StartupGate>
      {({ validation }) => <IdeaValidationPage validation={validation} />}
    </StartupGate>
  );
}
