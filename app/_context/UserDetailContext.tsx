"use client"
import React, { createContext, useState, ReactNode } from 'react';
import { UserDetail, UserDetailContextType } from '../types';

// Create context with proper type
export const UserDetailContext = createContext<UserDetailContextType>({
  userDetail: null,
  setUserDetail: () => {},
});

// Create provider component
export const UserDetailProvider = ({ children }: { children: ReactNode }) => {
  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
};