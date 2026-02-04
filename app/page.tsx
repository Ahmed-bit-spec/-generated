"use client"

import { Button } from "@/components/ui/button";
import { useClerk } from "@clerk/nextjs";
import { ArrowRight, Sparkles, Video, Zap, Shield, Globe } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { openSignIn, openSignUp } = useClerk();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
            <Video className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Video Studio
          </span>
        </div>
        
        <div className="flex gap-4">
          <Button 
            variant="ghost"
            onClick={() => openSignIn()}
          >
            Sign In
          </Button>
          <Button 
            onClick={() => openSignUp()}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">
              No credit card required
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Create <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI Videos</span> in Seconds
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Transform your ideas into stunning short videos with artificial intelligence. 
            No editing skills needed - just your creativity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Button 
              size="lg"
              onClick={() => openSignUp()}
              className="text-lg px-8 py-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
            >
              Start Creating Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => openSignIn()}
              className="text-lg px-8 py-6"
            >
              Already have account?
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose AI Video Studio?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8 text-purple-600" />,
                title: "Lightning Fast",
                description: "Generate complete videos in under 2 minutes"
              },
              {
                icon: <Sparkles className="h-8 w-8 text-pink-600" />,
                title: "AI Magic",
                description: "Advanced AI for scripts, images, and voiceovers"
              },
              {
                icon: <Shield className="h-8 w-8 text-blue-600" />,
                title: "Easy to Use",
                description: "No technical skills required, anyone can create"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="p-3 bg-white rounded-lg w-fit mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Sign Up", desc: "Create your free account" },
              { step: "2", title: "Choose Topic", desc: "Pick from our templates" },
              { step: "3", title: "Customize", desc: "Add your personal touch" },
              { step: "4", title: "Download", desc: "Get your video instantly" }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center gap-2 mb-4">
                <Video className="h-6 w-6 text-white" />
                <span className="text-xl font-bold">AI Video Studio</span>
              </div>
              <p className="text-gray-400">© 2024 All rights reserved</p>
            </div>
            
            <div className="flex gap-6">
              <Link href="#" className="text-gray-400 hover:text-white">Privacy Policy</Link>
              <Link href="#" className="text-gray-400 hover:text-white">Terms of Service</Link>
              <Link href="#" className="text-gray-400 hover:text-white">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}