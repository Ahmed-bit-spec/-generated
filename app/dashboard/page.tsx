"use client"

import { useClerk, UserButton } from '@clerk/nextjs'
import { LogOut } from 'lucide-react'
import React from 'react'

const page = () => {

const {signOut} = useClerk();

  return (
    <div>
    <button onClick={() => signOut({ redirectUrl: '/' })}>Sign out</button>

    <UserButton />
    </div>
  )
}

export default page
