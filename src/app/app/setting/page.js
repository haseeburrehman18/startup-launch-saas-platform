'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AiFillSetting } from 'react-icons/ai'
import { GoPerson } from 'react-icons/go'
import { MdOutlineSettings } from 'react-icons/md'
import { BiWallet } from "react-icons/bi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import Settingprofile from '../../../components/settingprofile'
import Settingstartupdetails from '../../../components/settingstartupdetails'
import Settingbilling from '../../../components/settingbilling'
import Settingaccount from '../../../components/settingaccount'

const TAB_KEYS = ["profile", "startup", "billing", "account"]

function page() {
  const router = useRouter()
  const search = useSearchParams()
  const requested = TAB_KEYS.indexOf(search.get("tab") || "profile")

let [tab,setTab]=useState([
  {icon:<GoPerson />,text:"Profile",active:requested <= 0,comp:<Settingprofile/>},
  {icon:<HiOutlineBuildingOffice2 />,text:"Startup Details",active:requested === 1,comp:<Settingstartupdetails/>},
  {icon:< BiWallet/>,text:"Billing",active:requested === 2,comp:<Settingbilling/>},
  {icon:<MdOutlineSettings />,text:"Account",active:requested === 3,comp:<Settingaccount/>},
  
])

useEffect(() => {
  const index = TAB_KEYS.indexOf(search.get("tab") || "")
  if (index < 0) return
  setTab((current) => current.map((item, id) => ({ ...item, active: id === index })))
}, [search])

  return (
    <div className='p-5 min-h-screen'>
        <div>

          <div className='grid grid-cols-4 border-t border-gray-200 border-b bg-white text-xs sm:text-sm rounded-t-2xl overflow-hidden' >
{
  tab.map((item,idx)=>(
            
              <button key={item.text} type="button" onClick={()=>{
                setTab(
                  tab.map((it,id)=>({
                    ...it,
                    active: id==idx
              }))
                )
                router.replace(`/app/setting?tab=${TAB_KEYS[idx]}`)
              }} className={`p-3 flex items-center justify-center border-b-2 ${item.active ?"border-[#1E9C90] text-[#179689] bg-[#F0FDFA]  ":" text-[#4B5C70] border-0"} font-bold gap-2`}>
                    <span className='font-extrabold'>{item.icon}</span> 
                    <p className='hidden sm:block'>{item.text}</p>
                </button>



            

  
  ))
}  

          </div>  

{tab.map((item)=>(
  item.active ? <div key={item.text}>{item.comp}</div> : null
))}

        </div>
    </div>
  )
}

export default page