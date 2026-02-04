"use client"
import { useUser } from '@clerk/nextjs'
import React, { ReactNode, useEffect } from 'react'

const Provider = ({children} : {children: ReactNode}) => {
  const { user } = useUser();

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
      isNewUser();
    }
  }, [user]);

  const isNewUser = async () => {
    const email = user?.primaryEmailAddress?.emailAddress;
    if (email) {
      try {
        const response = await fetch('/api/check-user', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            email, 
            name: user?.fullName || "Aan la garan", 
            imageUrl: user?.imageUrl || "" 
          }),
        });
        
        const result = await response.json();
        console.log('User check result:', result);
        
        if (!result.success) {
          console.error('Failed to check/create user:', result.error);
        }
      } catch (error) {
        console.error('Error checking user:', error);
      }
    }
  }

  return <>{children}</>
}

export default Provider
