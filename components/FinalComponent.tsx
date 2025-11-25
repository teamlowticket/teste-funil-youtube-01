"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { loadVturbPlayer } from "@/utils/vturbLoader"

// Declaração de tipos para elementos customizados
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vturb-smartplayer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        id?: string
        style?: React.CSSProperties
      }
    }
  }
}

interface FinalComponentProps {
  balance: number
}

export default function FinalComponent({ balance }: FinalComponentProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    // Proteção contra execução no servidor
    if (typeof window === "undefined") return
    
    setIsClient(true)

    // Captura os parâmetros UTM da URL atual
    const currentSearchParams = window.location.search
    
    // Log dos UTMs capturados para debug
    if (currentSearchParams) {
      console.log("UTM Parameters captured on final page:", currentSearchParams)
    }

    // Carregar player Vturb usando o sistema de carregamento único
    loadVturbPlayer('a3f7e8d91b2c4a5f6e0d8c9b', '12a4b567-c890-4d12-a345-67890bcdef12')
      .catch(error => console.error("Erro ao carregar player:", error))

    // Delay para garantir que scripts externos sejam carregados primeiro
    const timer = setTimeout(() => {
      // Dispara evento de conversão com Facebook Pixel
      try {
        if (typeof window !== "undefined" && (window as any).fbq) {
          (window as any).fbq('track', 'Lead', {
            content_name: 'YouTube Video Quiz Completion',
            value: 213.00,
            currency: 'USD'
          })
          console.log("Facebook Pixel Lead event triggered")
        }
      } catch (error) {
        console.warn("Facebook Pixel not available:", error)
      }

      // Integração com Utmify para conversão
      try {
        if (typeof window !== "undefined" && (window as any).utmify) {
          (window as any).utmify.conversion('final-page-reached')
          console.log("Utmify conversion event triggered")
        }
      } catch (error) {
        console.warn("Utmify not available:", error)
      }
    }, 2000) // Delay de 2 segundos

    return () => {
      clearTimeout(timer)
    }
  }, [])

  const comments = [
    {
      username: "Sarahwilliams",
      time: "20 min ago",
      text: "Glad I watched until the end! 🙏 🙏",
      likes: 13,
      avatar: "/profile-1.png",
    },
    {
      username: "Margaretjones",
      time: "1 min ago",
      text: "@Sarahwilliams: Me too, but thankfully I didn't close it beforehand.",
      likes: 1,
      avatar: "/profile-2.png",
    },
    {
      username: "Susansmith",
      time: "2 days ago",
      text: "Has anyone who has tried it before can tell me if it works?",
      likes: 3,
      avatar: "/profile-3.png",
    },
    {
      username: "mariaevans",
      time: "2 days ago",
      text: "@Susansmith: Yes, it does work. I tested it, and it worked!",
      likes: 1,
      avatar: "/profile-4.png",
    },
    {
      username: "Susansmith",
      time: "2 days ago",
      text: "@mariaevans: Thank you, I'll give it a try then.",
      likes: 3,
      avatar: "/profile-3.png",
    },
    {
      username: "Beneditagreen",
      time: "20 min ago",
      text: "Awesome, I've been doing it for 3 hours, and the balance is already going up. Thanks a lot! 💖",
      likes: 0,
      avatar: "/profile-5.png",
    },
    {
      username: "thomaslewis",
      time: "48 min ago",
      text: "AHH. I loved this. I never imagined making money by doing these simple reviews.",
      likes: 35,
      avatar: "/profile-2.png",
    },
    {
      username: "lidiabernardino",
      time: "1 day ago",
      text: "I'm making $200 a day, VERY EASY to review these ads! Yay!",
      likes: 0,
      avatar: "/profile-1.png",
    },
    {
      username: "nayaraazevedo",
      time: "11 min ago",
      text: "Watch this video until the end. It's really worth it.",
      likes: 0,
      avatar: "/profile-5.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black">
      <div className="bg-gradient-to-r from-zinc-900 via-black to-zinc-900 shadow-xl border-b border-red-600/30 sticky top-0 z-10 backdrop-blur-sm">
        <div className="flex items-center justify-between px-3 sm:px-6 py-4 sm:py-5 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-gradient-to-br from-zinc-800 to-black border border-red-600/20 rounded-xl p-2 sm:p-3">
              <Image 
                src="/youtube.webp" 
                alt="YouTube Logo" 
                width={120} 
                height={40}
                className="object-contain"
              />
            </div>
          </div>
          <div className="bg-gradient-to-r from-red-600/20 to-red-700/20 border border-red-600/40 text-red-400 px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-lg sm:text-xl shadow-lg shadow-red-600/20 backdrop-blur-sm">
            <span className="text-red-300">$</span> {balance.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl sm:rounded-3xl shadow-2xl shadow-red-600/10 overflow-hidden mb-6 sm:mb-8 border border-red-600/30">
          <div className="aspect-video relative bg-gradient-to-br from-black via-zinc-900 to-black">
            {isClient ? (
              <div 
                dangerouslySetInnerHTML={{
                  __html: '<vturb-smartplayer id="vid-a3f7e8d91b2c4a5f6e0d8c9b" style="display: block; margin: 0 auto; width: 100%; "></vturb-smartplayer>'
                }}
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-white text-lg">Loading player...</div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl sm:rounded-3xl shadow-2xl shadow-red-600/10 p-5 sm:p-8 mb-6 sm:mb-8 border border-red-600/30">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-5 leading-tight">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Secret Microtasks:</span>{" "}
            <span className="text-white">Earned money by watching videos? To cash out and complete more microtasks, watch this 4-minute tutorial.</span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-gray-400 text-sm sm:text-base">
            <span className="font-semibold">1,234,567 views</span>
            <span className="hidden sm:inline text-red-600/50">•</span>
            <span className="font-semibold">Dec 23, 2024</span>
            <span className="hidden sm:inline text-red-600/50">•</span>
            <div className="flex items-center gap-2 bg-red-600/10 border border-red-600/30 px-3 py-1.5 rounded-full">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-bold text-red-400">98% liked this</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl sm:rounded-3xl shadow-2xl shadow-red-600/10 p-5 sm:p-8 border border-red-600/30">
          <div className="flex items-center justify-between mb-6 sm:mb-8 pb-4 border-b border-red-600/20">
            <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Comments</h2>
            <span className="text-base sm:text-lg font-bold text-red-400 bg-red-600/10 border border-red-600/30 px-3 py-1 rounded-full">51,826</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {comments.map((comment, index) => (
              <div key={index} className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/70 border border-red-600/10 hover:border-red-600/30 transition-all duration-300">
                <div className="flex-shrink-0">
                  <img
                    src={comment.avatar || "/placeholder.svg"}
                    alt={`${comment.username} avatar`}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-red-600/30"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <span className="font-semibold text-white text-sm sm:text-base">@{comment.username}</span>
                    <span className="text-gray-500 text-xs sm:text-sm">{comment.time}</span>
                  </div>
                  <p className="text-gray-300 mb-2 sm:mb-3 leading-relaxed text-sm sm:text-base">{comment.text}</p>
                  <div className="flex items-center gap-4 sm:gap-6 text-gray-500">
                    <button className="flex items-center gap-1 sm:gap-2 hover:text-red-500 transition-colors group text-xs sm:text-sm">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L17 11v9m7-10h-2M7 20H5a2 2 0 00-2-2v-6a2 2 0 002-2h2.5"
                        />
                      </svg>
                      <span className="font-medium">{comment.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 sm:gap-2 hover:text-red-600 transition-colors group text-xs sm:text-sm">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.737 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v2a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h-2m5-10H5a2 2 0 00-2 2v6a2 2 0 002 2h2.5"
                        />
                      </svg>
                    </button>
                    <button className="font-medium hover:text-gray-300 transition-colors text-xs sm:text-sm">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 text-center">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-zinc-800 to-zinc-900 hover:from-red-600/20 hover:to-red-700/20 text-white font-bold rounded-xl transition-all duration-300 text-sm sm:text-base border border-red-600/30 hover:border-red-600/50 hover:scale-[1.02] shadow-lg">
              Load more comments
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
