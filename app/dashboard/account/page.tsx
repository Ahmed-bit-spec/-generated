"use client"
import React, { useContext } from 'react'
import { UserProfile, useUser } from '@clerk/nextjs'
import { UserDetailContext } from '../../_context/UserDetailContext'
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Coins, 
  Video, 
  User, 
  Crown, 
  TrendingUp, 
  Shield, 
  Zap,
  Calendar,
  Clock,
  Settings,
  CreditCard,
  Sparkles,
  Globe,
  Award,
  Download,
  Palette
} from 'lucide-react'
import Header from '../_components/Header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from 'next/link'

const Account = () => {
    const { userDetail } = useContext(UserDetailContext);
    const { user } = useUser();

    // Calculate remaining videos
    const remainingVideos = userDetail ? Math.floor(userDetail.credits / 10) : 0;
    const totalPossibleVideos = 10; // For progress calculation
    const videosCreated = totalPossibleVideos - remainingVideos;

    // Calculate progress percentage
    const creditProgress = userDetail ? (userDetail.credits / 100) * 100 : 0;

    // Get membership level based on credits
    const getMembershipLevel = () => {
        if (!userDetail) return 'Free';
        if (userDetail.credits >= 500) return 'Premium';
        if (userDetail.credits >= 100) return 'Pro';
        return 'Starter';
    };

    const membershipLevel = getMembershipLevel();

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            
            <div className='p-4 md:p-8 lg:p-12 pt-24'>
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl">
                            <User className='w-8 h-8 text-white' />
                        </div>
                        <div>
                            <h1 className='font-bold text-3xl md:text-4xl text-gray-900'>
                                My Account
                            </h1>
                            <p className="text-gray-600">
                                Welcome back, {user?.firstName}! Manage your profile and credits
                            </p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    
                    {/* Left Column: Stats & Membership */}
                    <div className='lg:col-span-1 space-y-6'>
                        {/* Credits Card */}
                        <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg">
                                            <Coins className='w-5 h-5 text-yellow-600' />
                                        </div>
                                        <CardTitle className="text-lg">Credit Balance</CardTitle>
                                    </div>
                                    <Badge variant="outline" className="text-sm">
                                        {remainingVideos} videos left
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-3xl font-bold text-gray-900">{userDetail?.credits || 0}</p>
                                            <p className="text-sm text-gray-500">Total Credits</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-purple-600">{remainingVideos}</p>
                                            <p className="text-sm text-gray-500">Videos Available</p>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Credit Usage</span>
                                            <span className="font-medium">{creditProgress.toFixed(0)}%</span>
                                        </div>
                                        <Progress value={creditProgress} className="h-2" />
                                    </div>
                                    
                                    <div className="pt-4 border-t">
                                        <p className="text-sm text-gray-600 mb-3">💡 Each video costs 10 credits</p>
                                        <Link href="/dashboard/upgrade" className="w-full">
                                            <Button className="w-full gap-2 bg-gradient-to-r from-purple-600 to-pink-600">
                                                <CreditCard className="w-4 h-4" />
                                                Add More Credits
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Membership Card */}
                        <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
                                        <Crown className='w-5 h-5 text-purple-600' />
                                    </div>
                                    <CardTitle className="text-lg">Membership Status</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className={`p-1 rounded-full ${
                                                membershipLevel === 'Premium' 
                                                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400' 
                                                    : membershipLevel === 'Pro' 
                                                    ? 'bg-gradient-to-r from-purple-400 to-pink-400'
                                                    : 'bg-gradient-to-r from-blue-400 to-cyan-400'
                                            }`}>
                                                <Award className={`w-5 h-5 ${
                                                    membershipLevel === 'Premium' 
                                                        ? 'text-white' 
                                                        : membershipLevel === 'Pro'
                                                        ? 'text-white'
                                                        : 'text-white'
                                                }`} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-lg">{membershipLevel} Plan</p>
                                                <p className="text-sm text-gray-600">
                                                    {membershipLevel === 'Premium' 
                                                        ? 'Unlimited access' 
                                                        : membershipLevel === 'Pro'
                                                        ? 'Priority features'
                                                        : 'Basic features'
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <Separator />
                                    
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Zap className="w-4 h-4 text-green-600" />
                                                <span className="text-sm">AI Generation Speed</span>
                                            </div>
                                            <Badge variant={membershipLevel === 'Premium' ? 'default' : 'outline'}>
                                                {membershipLevel === 'Premium' ? 'Fastest' : 'Standard'}
                                            </Badge>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Shield className="w-4 h-4 text-blue-600" />
                                                <span className="text-sm">Video Quality</span>
                                            </div>
                                            <Badge variant={membershipLevel === 'Premium' ? 'default' : 'outline'}>
                                                {membershipLevel === 'Premium' ? '4K' : 'HD'}
                                            </Badge>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Globe className="w-4 h-4 text-purple-600" />
                                                <span className="text-sm">Commercial Rights</span>
                                            </div>
                                            <Badge variant={membershipLevel === 'Premium' ? 'default' : 'outline'}>
                                                {membershipLevel === 'Premium' ? 'Yes' : 'Limited'}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Stats */}
                        <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg">
                                        <TrendingUp className='w-5 h-5 text-blue-600' />
                                    </div>
                                    <CardTitle className="text-lg">Activity Summary</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl">
                                            <div className="text-2xl font-bold text-purple-700 mb-1">{videosCreated}</div>
                                            <div className="text-sm text-gray-600">Videos Created</div>
                                        </div>
                                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl">
                                            <div className="text-2xl font-bold text-blue-700 mb-1">{remainingVideos}</div>
                                            <div className="text-sm text-gray-600">Videos Left</div>
                                        </div>
                                    </div>
                                    
                                    <div className="pt-4 border-t">
                                        <h4 className="font-semibold mb-2">Recent Activity</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <Video className="w-4 h-4 text-green-600" />
                                                    <span>Last video created</span>
                                                </div>
                                                <span className="text-gray-500">2 days ago</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <Coins className="w-4 h-4 text-yellow-600" />
                                                    <span>Credits added</span>
                                                </div>
                                                <span className="text-gray-500">1 week ago</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Profile Settings */}
                    <div className='lg:col-span-2 space-y-6'>
                        <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                                            <Settings className='w-5 h-5 text-green-600' />
                                        </div>
                                        <CardTitle className="text-xl">Profile Settings</CardTitle>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href="/dashboard">
                                            <Sparkles className="w-4 h-4 mr-2" />
                                            Go to Dashboard
                                        </Link>
                                    </Button>
                                </div>
                                <CardDescription>
                                    Manage your account information and preferences
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <UserProfile 
                                    routing="hash" 
                                    appearance={{
                                        elements: {
                                            rootBox: "w-full shadow-none",
                                            card: "shadow-none w-full border-none p-0",
                                            navbar: "border-b mb-6",
                                            navbarButton: "text-gray-700 hover:text-purple-600",
                                            scrollBox: "p-0",
                                            pageScrollBox: "pt-0",
                                            headerTitle: "text-2xl font-bold text-gray-900",
                                            headerSubtitle: "text-gray-600",
                                            formButtonPrimary: "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
                                            formFieldLabel: "text-gray-700 font-medium",
                                            formFieldInput: "border-gray-300 focus:border-purple-500 focus:ring-purple-500",
                                            avatarBox: "w-20 h-20",
                                            profileSection__activeDevices: "border-t border-gray-200 pt-6"
                                        },
                                        variables: {
                                            colorPrimary: "#8b5cf6",
                                            colorText: "#374151"
                                        }
                                    }}
                                />
                            </CardContent>
                        </Card>

                        {/* Account Actions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg">
                                            <Download className='w-5 h-5 text-orange-600' />
                                        </div>
                                        <CardTitle className="text-lg">Export Data</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-gray-600 mb-4">
                                        Download your videos and account data
                                    </p>
                                    <Button variant="outline" className="w-full gap-2">
                                        <Download className="w-4 h-4" />
                                        Export All Data
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg">
                                            <Palette className='w-5 h-5 text-indigo-600' />
                                        </div>
                                        <CardTitle className="text-lg">Preferences</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-gray-600 mb-4">
                                        Customize your video creation preferences
                                    </p>
                                    <Button variant="outline" className="w-full gap-2">
                                        <Settings className="w-4 h-4" />
                                        Edit Preferences
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Billing History (Placeholder) */}
                        <Card className="border shadow-lg hover:shadow-xl transition-shadow">
                            <CardHeader className="pb-3">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg">
                                        <CreditCard className='w-5 h-5 text-cyan-600' />
                                    </div>
                                    <CardTitle className="text-lg">Billing History</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium">100 Credits</p>
                                            <p className="text-sm text-gray-500">Starter Pack</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">$9.99</p>
                                            <p className="text-sm text-gray-500">Jan 15, 2024</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium">30 Free Credits</p>
                                            <p className="text-sm text-gray-500">Welcome Bonus</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">$0.00</p>
                                            <p className="text-sm text-gray-500">Jan 1, 2024</p>
                                        </div>
                                    </div>
                                    
                                    <Button variant="outline" className="w-full">
                                        View All Transactions
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="mb-6 md:mb-0">
                            <h3 className="text-2xl font-bold mb-2">Need More Power?</h3>
                            <p className="text-purple-100">
                                Upgrade to Premium for unlimited videos and advanced features
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <Link href="/dashboard">
                                <Button variant="outline" className="bg-white/20 hover:bg-white/30 border-white/30 text-white">
                                    Go to Dashboard
                                </Button>
                            </Link>
                            <Link href="/dashboard/upgrade">
                                <Button className="bg-white text-purple-600 hover:bg-gray-100">
                                    <Crown className="w-4 h-4 mr-2" />
                                    Upgrade Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Account