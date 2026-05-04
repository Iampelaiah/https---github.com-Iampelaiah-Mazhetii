
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/Navigation"
import { Search, MapPin, Wrench, Brush, Hammer, Zap, Trees, Sparkles } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const categories = [
  { id: "plumber", name: "Plumber", icon: Wrench },
  { id: "painter", name: "Painter", icon: Brush },
  { id: "welder", name: "Welder", icon: Hammer },
  { id: "electrician", name: "Electrician", icon: Zap },
  { id: "gardener", name: "Gardener", icon: Trees },
]

const allProviders = [
  { id: "p1", name: "John's Plumbing", category: "Plumber", distance: "0.4 km", image: "https://picsum.photos/seed/u1/100/100", lat: 30, lng: 25 },
  { id: "p2", name: "Maria's Paints", category: "Painter", distance: "0.6 km", image: "https://picsum.photos/seed/u2/100/100", lat: 65, lng: 60 },
  { id: "p3", name: "Sparky Pro", category: "Electrician", distance: "0.8 km", image: "https://picsum.photos/seed/u3/100/100", lat: 25, lng: 75 },
  { id: "p4", name: "Welding Master", category: "Welder", distance: "1.2 km", image: "https://picsum.photos/seed/u4/100/100", lat: 45, lng: 40 },
  { id: "p5", name: "Green Thumb", category: "Gardener", distance: "0.9 km", image: "https://picsum.photos/seed/u5/100/100", lat: 80, lng: 20 },
]

export default function ClientHome() {
  const [search, setSearch] = useState("")
  const [showAiInput, setShowAiInput] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const filteredProviders = activeCategory 
    ? allProviders.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase())
    : allProviders

  const handleCategoryClick = (id: string) => {
    setActiveCategory(prev => prev === id ? null : id)
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="px-6 pt-10 pb-4 space-y-3 shrink-0">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-headline text-primary font-bold italic">Mazheti</h1>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/5">
             <Image src="https://picsum.photos/seed/user_me/100/100" alt="Profile" width={40} height={40} />
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10">CLIENT MODE</Badge>
           <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Expert results nearby</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search services or pros..." 
            className="pl-10 h-11 rounded-2xl border-none bg-card shadow-sm" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <section className="px-6 py-2 shrink-0">
          <div className="flex justify-between w-full pb-2 gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button 
                  key={cat.id} 
                  onClick={() => handleCategoryClick(cat.id)}
                  className="flex flex-col items-center gap-1.5 flex-1 min-w-[60px] group outline-none"
                >
                  <div className={cn(
                    "h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm",
                    isActive 
                      ? "bg-primary text-background scale-110 shadow-lg shadow-primary/20" 
                      : "bg-white border border-border/50 text-primary hover:border-primary/30"
                  )}>
                    <cat.icon className="h-5 w-5" />
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    {cat.name}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="flex-1 relative px-6 py-2">
          <div className="h-full w-full rounded-[2.5rem] overflow-hidden relative border border-white/20 bg-[#F7F3F1] shadow-inner">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ 
              backgroundImage: "radial-gradient(circle, #601410 1px, transparent 1px)", 
              backgroundSize: "24px 24px" 
            }} />

            <AnimatePresence>
              {filteredProviders.map((p) => (
                <motion.div 
                  key={p.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10" 
                  style={{ top: `${p.lat}%`, left: `${p.lng}%` }}
                >
                  <div className="flex flex-col items-center group">
                    <div className="relative">
                      <div className="h-12 w-12 rounded-full border-4 border-accent bg-white shadow-xl overflow-hidden relative group-hover:scale-110 transition-transform">
                        <Image src={p.image} alt={p.name} fill className="object-cover" />
                      </div>
                    </div>
                    <Badge className="bg-accent text-accent-foreground font-black text-[9px] px-2 py-0 rounded-lg mt-1 border border-white/20">
                      {p.distance}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping" />
                <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 relative" />
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
              className="absolute bottom-6 left-6 z-30"
            >
              <Button onClick={() => setShowAiInput(!showAiInput)} className="h-14 px-6 rounded-2xl bg-primary text-white shadow-2xl gap-2 font-bold hover:scale-105 transition-transform shadow-primary/40">
                <Sparkles className="h-5 w-5 fill-accent text-accent" /> Post Job with AI
              </Button>
            </motion.div>
          </div>
        </section>

        <AnimatePresence>
          {showAiInput && (
            <motion.div 
              initial={{ opacity: 0, y: 100 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 100 }} 
              className="absolute inset-x-0 bottom-0 z-40 bg-white rounded-t-[2.5rem] p-8 border-t border-border/50 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-headline text-xl font-bold text-primary">Describe your issue...</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowAiInput(false)}>Close</Button>
              </div>
              <p className="text-xs text-muted-foreground italic mb-4">"My kitchen sink is leaking and the water is getting into the cabinet below. It's urgent."</p>
              <Input placeholder="Type anything, our AI will structure it..." className="h-14 rounded-xl bg-muted border-none px-4 mb-4" autoFocus />
              <Button className="w-full h-12 rounded-xl bg-primary text-white font-bold">Refine with AI</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Navigation />
    </div>
  )
}
