"use client"
import React, { useState, useContext } from 'react'
import { Button } from '@/components/ui/button'
import { 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Shield, 
  Gift,
  TrendingUp,
  CreditCard,
  Clock,
  ArrowLeft
} from 'lucide-react'
import { UserDetailContext } from '@/app/_context/UserDetailContext'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import axios from 'axios'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from 'next/link'

const Upgrade = () => {
  const { userDetail, setUserDetail } = useContext(UserDetailContext)
  const { user } = useUser()
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)
  const [paymentDialog, setPaymentDialog] = useState(false)
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  })

  const plans = [
    { 
      id: 'free',
      name: 'Free Trial', 
      credits: 30, 
      price: 0, 
      desc: 'Tijaabo bilaash ah',
      popular: false,
      features: [
        '3 videos free',
        'Basic AI features',
        '480p quality',
        'Community support'
      ]
    },
    { 
      id: 'starter',
      name: 'Starter', 
      credits: 100, 
      price: 9.99, 
      desc: 'Bilowga hal-abuurka',
      popular: true,
      features: [
        '10 AI videos',
        'HD 720p quality',
        'Faster generation',
        'Email support',
        'No watermarks'
      ]
    },
    { 
      id: 'pro',
      name: 'Pro Creator', 
      credits: 500, 
      price: 29.99, 
      desc: 'Hal-abuuraha professional',
      popular: false,
      features: [
        '50 AI videos',
        'Full HD 1080p',
        'Priority generation',
        '24/7 support',
        'Custom styles',
        'Commercial license'
      ]
    }
  ]

  const handleSelectPlan = async (plan: any) => {
    if (!user?.primaryEmailAddress?.emailAddress) {
      toast.error("Please sign in to purchase credits");
      return;
    }

    if (plan.price === 0) {
      await handleFreePlan(plan);
    } else {
      setSelectedPlan(plan);
      setPaymentDialog(true);
    }
  }

  const handleFreePlan = async (plan: any) => {
    setIsProcessing(true);
    try {
      const email = user?.primaryEmailAddress?.emailAddress;
      const currentCredits = userDetail?.credits || 0;
      const newCredits = currentCredits + plan.credits;
      
      // Update in database
      const response = await axios.post('/api/update-credits', {
        email: email,
        credits: newCredits
      });
      
      if (response.data.success && userDetail) {
        // Update local state
        setUserDetail({
          ...userDetail,
          credits: newCredits
        });
        
        toast.success(`Waxaad ku guuleysatay ${plan.credits} credits!`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Dhibaato ayaa dhacday");
    } finally {
      setIsProcessing(false);
    }
  }

  const handlePayment = async () => {
    if (!selectedPlan || !userDetail || !user?.primaryEmailAddress?.emailAddress) return;
    
    // Simple validation
    if (!paymentDetails.cardNumber || !paymentDetails.expiry || !paymentDetails.cvv || !paymentDetails.name) {
      toast.error("Fadlan buuxi dhammaan macluumaadka lacag-bixinta");
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const email = user.primaryEmailAddress.emailAddress;
      const currentCredits = userDetail.credits;
      const newCredits = currentCredits + selectedPlan.credits;
      
      // Update in database
      const response = await axios.post('/api/update-credits', {
        email: email,
        credits: newCredits
      });
      
      if (response.data.success) {
        // Update local state
        setUserDetail({
          ...userDetail,
          credits: newCredits
        });
        
        toast.success(
          <div>
            <p className="font-bold">Masha Allah! Lacag-bixintu waa guulaysatay</p>
            <p className="text-sm">{selectedPlan.credits} credits ayaa laguu daray account-kaaga</p>
          </div>
        );
        
        setPaymentDialog(false);
        setPaymentDetails({ cardNumber: '', expiry: '', cvv: '', name: '' });
      }
      
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Lacag-bixintu waa fashilantay, fadlan isku day mar kale");
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-purple-50 p-4 md:p-8">
      {/* Header with back button */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/dashboard">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Main content */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full mb-6">
          <Sparkles className="h-4 w-4" />
          <span className="font-medium">UPGRADE YOUR CREATION POWER</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Take Your <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI Videos</span> To The Next Level
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Choose the perfect plan for your creative journey. More credits, more features, unlimited possibilities.
        </p>
      </div>

      {/* Current Balance */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="bg-white rounded-2xl border shadow-lg p-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Current Balance</h3>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl">
                  <CreditCard className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <p className="text-4xl font-bold text-gray-900">{userDetail?.credits || 0}</p>
                  <p className="text-gray-600">Available Credits</p>
                </div>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-500 mb-2">Each video costs 10 credits</p>
              <p className="text-lg font-semibold text-gray-900">
                You can create <span className="text-purple-600">{Math.floor((userDetail?.credits || 0) / 10)}</span> more videos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 ${
                plan.popular 
                  ? 'border-purple-500 shadow-lg ring-2 ring-purple-200 transform hover:-translate-y-1' 
                  : 'hover:-translate-y-1'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-bl-lg">
                    <span className="text-sm font-bold">MOST POPULAR</span>
                  </div>
                </div>
              )}
              
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600">{plan.desc}</p>
                </div>
                
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-gray-900 mb-2">
                    ${plan.price}
                    {plan.price > 0 && <span className="text-lg text-gray-500">/one-time</span>}
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full">
                    <Gift className="h-4 w-4 text-purple-600" />
                    <span className="font-bold text-purple-700">{plan.credits} Credits</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full text-lg py-6 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                      : 'bg-gray-900 hover:bg-black'
                  }`}
                  onClick={() => handleSelectPlan(plan)}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Clock className="h-5 w-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : plan.price === 0 ? (
                    'Get Free Credits'
                  ) : (
                    `Get ${plan.credits} Credits`
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={paymentDialog} onOpenChange={setPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Complete Your Purchase</DialogTitle>
            <DialogDescription>
              You're about to add {selectedPlan?.credits} credits to your account
            </DialogDescription>
          </DialogHeader>
          
          {selectedPlan && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-lg">{selectedPlan.name} Plan</h4>
                  <p className="text-gray-600">{selectedPlan.credits} credits</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">${selectedPlan.price}</p>
                  <p className="text-sm text-gray-500">one-time payment</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="card-number">Card Number</Label>
              <Input
                id="card-number"
                placeholder="1234 5678 9012 3456"
                value={paymentDetails.cardNumber}
                onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={paymentDetails.expiry}
                  onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  type="password"
                  value={paymentDetails.cvv}
                  onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="name">Name on Card</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={paymentDetails.name}
                onChange={(e) => setPaymentDetails({...paymentDetails, name: e.target.value})}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setPaymentDialog(false)}
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="bg-gradient-to-r from-purple-600 to-pink-600"
            >
              {isProcessing ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay $${selectedPlan?.price}`
              )}
            </Button>
          </DialogFooter>
          
          <div className="text-center text-xs text-gray-500">
            <p>🔒 This is a simulation. No real payment will be processed.</p>
            <p>Your credits will be added instantly after clicking "Pay".</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Upgrade