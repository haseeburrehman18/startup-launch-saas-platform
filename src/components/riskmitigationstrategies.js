import React from 'react'

const severityStyle = {
    High: "bg-[#f8edea] text-[#f11d1d]",
    Medium: "bg-orange-50 text-orange-600",
    Low: "bg-[#F0FDF4] text-green-700",
};

function Riskmitigationstrategies({ description, severity = "Medium", mitigation }) {
    return (
        <div className='mt-2 p-4 rounded-2xl bg-[#F9FAFB]'>
            <div className='flex justify-between items-center'>
                <div className='font-bold'>{description}</div>
                <div className={`text-[12px] rounded-xl py-1 px-3 font-bold ${severityStyle[severity] || severityStyle.Medium}`}>{severity}</div>
            </div>
            <p className='text-gray-600 my-1.5'>{mitigation}</p>
        </div>
    )
}

export default Riskmitigationstrategies