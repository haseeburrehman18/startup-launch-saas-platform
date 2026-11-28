import React from "react";

const threatStyle = {
  High: "text-red-700 bg-[#FEF2F2]",
  Medium: "text-orange-700 bg-[#FFF7ED]",
  Low: "text-green-700 bg-[#F0FDF4]",
};

function Ideavalidationcomptitor({ competitors = [] }) {
  return (
    <div className="overflow-scroll">
      <table className="min-w-full text-left text-[#394157]">
        <thead>
          <tr>
            <th className="p-3">Competitor</th>
            <th className="p-3">Market Share</th>
            <th className="p-3">Strengths</th>
            <th className="p-3">Weaknesses</th>
            <th className="p-3">Threat Level</th>
          </tr>
        </thead>
        <tbody>
          {competitors.length === 0 && (
            <tr>
              <td className="p-3 text-gray-500" colSpan={5}>
                No competitors yet for this startup.
              </td>
            </tr>
          )}
          {competitors.map((item) => (
            <tr key={item.id || item.name} className="text-gray-500">
              <td className="p-3 text-black font-semibold">{item.name}</td>
              <td className="p-3">{item.marketShare}%</td>
              <td className="p-3">{item.strengths}</td>
              <td className="p-3">{item.weaknesses}</td>
              <td className="p-3">
                <span
                  className={`px-2 font-semibold rounded-xl ${threatStyle[item.threatLevel] || threatStyle.Medium}`}
                >
                  {item.threatLevel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ideavalidationcomptitor;
