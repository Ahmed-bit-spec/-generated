"use client"
import React, { useEffect, useState } from 'react'
import Header from './_components/Header'
import SideNav from './_components/SideNav'
import { VideoDataContext } from '../_context/VideoDataContext'
import { UserDetailContext } from '../_context/UserDetailContext' // Hubi inuu yahay Context-kii saxda ahaa
import { useUser } from '@clerk/nextjs'
import axios from 'axios'

const DashboardLayout = ({ children }) => {
    const [videoData, setVideoData] = useState(null);
    const [userDetail, setUserDetail] = useState(null); // Magaca ka beddel UserDetailContext
    const { user } = useUser();

    useEffect(() => {
        if (user) {
            getUserDetail();
        }
    }, [user]);

    const getUserDetail = async () => {
        try {
            const email = user?.primaryEmailAddress?.emailAddress;
            const res = await axios.get(`/api/get-user-detail?email=${email}`);
            setUserDetail(res.data);
        } catch (error) {
            console.error("Error fetching user detail:", error);
        }
    }

    return (
        // Halkan isticmaal Context-ga aad soo import garaysatay
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <VideoDataContext.Provider value={{ videoData, setVideoData }}>
                <div>
                    <div className='hidden md:block h-screen bg-white fixed mt-[65px] w-64 border-r'>
                        <SideNav />
                    </div>
                    <Header />
                    <div className='md:ml-64 p-5'>
                        {children}
                    </div>
                </div>
            </VideoDataContext.Provider>
        </UserDetailContext.Provider>
    )
}

export default DashboardLayout;