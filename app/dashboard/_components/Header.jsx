import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

import React, { useContext } from 'react'
import Link from 'next/link'
import { UserDetailContext } from '../../_context/UserDetailContext'

function Header() {

    const {userDetail, setUserDetail} = useContext(UserDetailContext);
  
  return (
    <div className='p-3 px-5 flex items-center justify-between shadow-md'>
      <div className='flex gap-4 items-center'>
      <Image src={'/logo.svg'} width={30} height={30} alt={'logo'}/>
      <h2 className='font-bold text-xl'>Ai Short Vid</h2>
      </div>

      <div className='flex gap-3 items-center'>
        <div className='flex items-center gap-4'>
          <Image src={'/dollar.png'} width={20} height={20} alt='money'/>
          <h2>{userDetail?.credits}</h2>
          
          </div>
      <Link href={'/dashboard'}><Button>Dashboard</Button></Link>
      <UserButton />
      </div>
    </div>
  )
}

export default Header
