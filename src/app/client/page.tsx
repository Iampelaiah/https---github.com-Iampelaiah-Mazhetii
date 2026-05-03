
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/Navigation"
import { Search, MapPin, Star, Wrench, Brush, Hammer, Zap, Trees, Navigation as NavIcon, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const categories = [
  { id: "plumbing", name: "Plumber", icon: Wrench },
  { id: "painting", name: "Painter", icon: Brush },
  { id: "welder", name: "Welder", icon: Hammer },
  { id: "electrical", name: "Electrician", icon: Zap },
  { id: "gardening", name: "Gardener", icon: Trees },
]

const providers = [
  {
    id: "p1",
    name: "John's Plumbing",
    category: "Plumber",
    rating: 4.8,
    reviews: 124,
    distance: "0.4 km",
    image: "https://picsum.photos/seed/u1/100/100",
    lat: 30,
    lng: 25
  },
  {
    id: "p2",
    name: "Maria's Paints",
    category: "Painter",
    rating: 4.9,
    reviews: 86,
    distance: "0.6 km",
    image: "https://picsum.photos/seed/u2/100/100",
    lat: 65,
    lng: 60
  },
  {
    id: "p3",
    name: "Sparky Pro",
    category: "Electrician",
    rating: 4.7,
    reviews: 210,
    distance: "0.8 km",
    image: "https://picsum.photos/seed/u3/100/100",
    lat: 25,
    lng: 75
  },
]

export default function ClientDashboard() {
  const [search, setSearch] = useState("")
  const [showAiInput, setShowAiInput] = useState(false)

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      {/* Immersive Header */}
      <header className="px-6 pt-10 pb-4 space-y-3 shrink-0">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-headline text-primary font-bold">Mazheti</h1>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
             <Image 
                src="https://picsum.photos/seed/user_me/100/100" 
                alt="Profile" 
                width={32} 
                height={32} 
                className="rounded-full"
                data-ai-hint="user profile"
             />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10">
              CLIENT MODE
           </Badge>
           <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Expert results, vetted artisans</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search services or pros..." 
            className="pl-10 h-11 rounded-2xl border-none bg-card shadow-sm ring-1 ring-border/5"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {/* Main Content Scene */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Categories Section */}
        <section className="px-6 py-2 shrink-0">
          <div className="flex justify-between w-full pb-2">
            {categories.map((cat) => (
              <div key={cat.id} className="flex flex-col items-center gap-1.5 flex-1">
                <div className="h-12 w-12 rounded-2xl bg-white border border-border/50 flex items-center justify-center text-primary shadow-sm active:scale-95 transition-transform">
                  <cat.icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground text-center w-full truncate">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Map Scene */}
        <section className="flex-1 relative px-6 py-2">
          <div className="h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl relative border border-white/20">
            <div className="absolute inset-0 bg-[#F7F3F1]" style={{ 
              backgroundImage: "radial-gradient(#A86F5C 0.5px, transparent 0.5px)", 
              backgroundSize: "32px 32px", 
              opacity: 0.2 
            }}></div>
            
            {providers.map((p) => (
              <div 
                key={p.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ top: `${p.lat}%`, left: `${p.lng}%` }}
              >
                <div className="flex flex-col items-center">
                  <div className="relative mb-[-8px] z-10">
                    <div className="h-12 w-12 rounded-full border-4 border-accent bg-white shadow-xl overflow-hidden">
                      <Image 
                        src={p.image} 
                        alt={p.name} 
                        fill 
                        className="object-cover"
                        data-ai-hint="artisan"
                      />
                    </div>
                  </div>
                  <Badge className="bg-accent text-accent-foreground font-black text-[9px] px-2 py-0 rounded-lg border-2 border-white">
                    {p.distance}
                  </Badge>
                </div>
              </div>
            ))}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping"></div>
                <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 relative" />
              </div>
            </div>

            {/* AI Assistant Toggle Button with Ghost Hover Animation */}
            <motion.div 
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-6 left-6 z-30"
            >
              <Button 
                onClick={() => setShowAiInput(!showAiInput)}
                className="h-14 px-6 rounded-2xl bg-primary text-white shadow-2xl shadow-primary/40 gap-2 font-bold hover:scale-105 transition-transform"
              >
                <Sparkles className="h-5 w-5 fill-accent text-accent" />
                Post Job with AI
              </Button>
            </motion.div>
          </div>
        </section>

        {/* AI Messy Description Overlay */}
        <AnimatePresence>
          {showAiInput && (
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="absolute inset-x-0 bottom-0 z-40 bg-white rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.1)] p-8 space-y-4 border-t border-border/50"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-headline text-xl font-bold text-primary">Describe your issue...</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowAiInput(false)}>Close</Button>
              </div>
              <p className="text-xs text-muted-foreground italic">"My kitchen sink is leaking and the water is getting into the cabinet below. It's urgent."</p>
              <Input 
                placeholder="Type anything, our AI will structure it..." 
                className="h-14 rounded-xl bg-muted border-none px-4"
                autoFocus
              />
              <Button className="w-full h-12 rounded-xl bg-primary text-white font-bold">
                Refine with AI
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Navigation />
    </div>
  )
}
