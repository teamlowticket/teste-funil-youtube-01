"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Play, Star, TrendingUp, DollarSign } from "lucide-react"

interface HomeComponentProps {
  onStartQuiz: () => void
}

export default function HomeComponent({ onStartQuiz }: HomeComponentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-2xl w-full relative z-10">
        {/* Logo Card */}
        <div className="flex items-center justify-center mb-8 sm:mb-12">
          <div className="bg-gradient-to-br from-zinc-900 to-black border border-red-600/20 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
            <Image 
              src="/youtube.webp" 
              alt="YouTube Logo" 
              width={140} 
              height={46}
              className="object-contain"
            />
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-gradient-to-br from-zinc-900/90 to-black/90 backdrop-blur-xl border border-red-600/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          {/* Heading with gradient */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/30 px-4 py-2 rounded-full mb-4">
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
              <span className="text-red-400 font-semibold text-sm">Exclusive Opportunity</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              Earn Money by Rating Videos
            </h1>

            <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4 py-6">
            <div className="text-center space-y-2">
              <div className="bg-red-600/10 border border-red-600/30 rounded-xl p-4 mx-auto w-fit">
                <DollarSign className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-gray-400 text-sm font-medium">Free Bonus</p>
            </div>
            <div className="text-center space-y-2">
              <div className="bg-red-600/10 border border-red-600/30 rounded-xl p-4 mx-auto w-fit">
                <TrendingUp className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-gray-400 text-sm font-medium">Easy Tasks</p>
            </div>
            <div className="text-center space-y-2">
              <div className="bg-red-600/10 border border-red-600/30 rounded-xl p-4 mx-auto w-fit">
                <Play className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-gray-400 text-sm font-medium">Quick Start</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 text-center">
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-red-400 font-semibold">Congratulations!</span> You've just won a free license to evaluate ads in our app.
            </p>

            <p className="text-gray-400 text-base leading-relaxed">
              Click the button below to start watching videos and claim your bonus instantly!
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <Button
              onClick={onStartQuiz}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-7 text-lg font-bold rounded-xl shadow-lg shadow-red-600/30 transition-all duration-300 hover:shadow-red-600/50 hover:scale-[1.02] group"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Start Now & Claim Bonus
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-6 pt-4 border-t border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-500 text-sm">1,247 active now</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              ))}
              <span className="text-gray-500 text-sm ml-1">4.9/5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
