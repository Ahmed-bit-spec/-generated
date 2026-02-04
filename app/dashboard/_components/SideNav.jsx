"use client"

import { CircleUser, FileVideo, PanelLeft, PanelsTopLeft } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const SideNav = () => {

    const MenuOption=[

        {

            id: 1,
            name: "Dashboard",
            path: '/dashboard',
            icon: PanelLeft
        },
        {

            id: 2,
            name: "Create New",
            path: '/dashboard/create-new',
            icon: FileVideo
        },{

            id: 3,
            name: "Upgrade",
            path: '/dashboard/upgrade',
            icon: PanelsTopLeft
        },{

            id: 4,
            name: "Acount",
            path: '/dashboard/account',
            icon: CircleUser
        },


    ]

    const path = usePathname();

  return (
    <div className='w-64 h-screen shadow-md p-5'>

        <div className='mt-3'>
            {
            
                MenuOption.map( (item, index) => (

                    <Link href={item.path} key={index} >
                     <div className={`flex items-center gap-4 p-3 hover:bg-primary hover:text-white rounded-md cursor-pointer 
                        ${path ==item.path&&'bg-primary text-white'}`}>
                     <item.icon />
                      <h2 className='text-xl'>{item.name}</h2>
                     </div>
                       
                    </Link>
                ))
            }
        </div>
    </div>
  )
}

export default SideNav
