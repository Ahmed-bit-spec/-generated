"use client"
import { useUser } from '@clerk/nextjs'
import React, { ReactNode, useEffect } from 'react'
import { checkUser } from './action/user';

const Provider = ({children} : {children: ReactNode}) => {
  const { user } = useUser();

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
      isNewUser();
    }
  }, [user]);

  const isNewUser = async() => {
    const email = user?.primaryEmailAddress?.emailAddress;
    if (email) {
      const result = await checkUser(email);
      console.log(result);
    }
  }

  return <div>{children}</div>
}

export default Provider