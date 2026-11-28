import React from 'react'

function statusClass(status) {
  if (status === "Draft") return "text-orange-700 bg-[#FFF7ED]";
  if (status === "Published") return "text-blue-600 bg-[#f1f6fd]";
  return "text-green-700 bg-[#F0FDF4]";
}

function Marketingcontentcalender({ items = [] }) {
  return (
    <div className='overflow-scroll'>
      <table className='min-w-full text-left text-[#394157]'>
        <thead>
          <tr className=''>
            <th className=' p-3'>Date</th>
            <th className=' p-3'>Platform</th>
            <th className=' p-3'>Content Type</th>
            <th className=' p-3'>Topic</th>
            <th className=' p-3'>Status </th>
          </tr>
          <hr className='text-gray-500 -w-full'/>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td className='p-3 text-sm text-gray-500' colSpan={5}>
                Content calendar will appear after marketing is generated.
              </td>
            </tr>
          )}
          {items.map((item, index) => (
            <tr className='text-gray-500' key={`${item.day}-${item.platform}-${index}`}>
              <td className='p-3  text-black font-semibold'>Day {item.day}</td>
              <td className='p-3'>
                <span className='py-1 px-2 bg-[#F3F4F6] rounded-md'>{item.platform}</span>
              </td>
              <td className='p-3 '>{item.contentType}</td>
              <td className='p-3 '>{item.topic}</td>
              <td className='p-3 '>
                <span className={`px-2 font-semibold rounded-xl ${statusClass(item.status)}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Marketingcontentcalender