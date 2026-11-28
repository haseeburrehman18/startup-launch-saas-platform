import React from 'react'
import { GrDocumentText } from 'react-icons/gr'

function Executivesummary({ summary }) {
  return (
    <div className='p-5 rounded-xl bg-white mt-7'>
      <div className='flex gap-2'>
        <div className='p-3 text-white rounded-xl bg-linear-to-br from-[#15ccbd] to-[#17b7d0]'>
          <GrDocumentText />
        </div>
        <div className='text-2xl font-bold '>Executive Summary</div>
      </div>
      <div className='flex flex-col gap-3 text-gray-500 font-semibold '>
        <p className='pt-3 whitespace-pre-line'>
          {summary || "The executive summary will appear after the business plan is generated."}
        </p>
      </div>
    </div>
  )
}
export default Executivesummary