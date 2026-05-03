"use client"

import { Navigation } from "@/components/Navigation"
import { Input } from "@/components/ui/input"
import { Search, Star, Heart, ArrowRight, Wrench, Brush, Hammer, Zap, Trees, MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { id: "all", name: "All Work", icon: null },
  { id: "plumbing", name: "Plumbing", icon: Wrench },
  { id: "painting", name: "Painting", icon: Brush },
  { id: "welding", name: "Welding", icon: Hammer },
  { id: "electrical", name: "Electrical", icon: Zap },
  { id: "gardening", name: "Gardening", icon: Trees },
]

const MOCK_PROJECTS = [
  { 
    id: 1, 
    title: "Modern Bathroom Renovation", 
    provider: "Thabo's Plumbing", 
    before: "https://picsum.photos/seed/p1b/600/800",
    after: "https://picsum.photos/seed/p1a/600/800",
    tags: ["Plumbing"],
    rating: 4.9,
    distance: "0.4 km",
    price: "$300.00",
    description: "Full bathroom refurb including leak-proof piping and matte finish tiling."
  },
  { 
    id: 2, 
    title: "Artistic Gate Design", 
    provider: "Iron Artisan", 
    before: "https://picsum.photos/seed/p2b/600/400",
    after: "https://picsum.photos/seed/p2a/600/400",
    tags: ["Welding"],
    rating: 4.8,
    distance: "1.2 km",
    price: "$150.00",
    description: "Custom decorative security gate with anti-rust coating."
  },
  { 
    id: 3, 
    title: "Exterior Color Refresh", 
    provider: "Maria's Paints", 
    before: "https://picsum.photos/seed/p3b/600/700",
    after: "https://picsum.photos/seed/p3a/600/700",
    tags: ["Painting"],
    rating: 4.7,
    distance: "0.8 km",
    price: "$45.00/hr",
    description: "Premium exterior paint job using weather-resistant materials."
  },
  { 
    id: 4, 
    title: "Eco Garden Overhaul", 
    provider: "Green Fingers", 
    before: "https://picsum.photos/seed/p4b/600/900",
    after: "https://picsum.photos/seed/p4a/600/900",
    tags: ["Gardening"],
    rating: 4.9,
    distance: "2.1 km",
    price: "$20.00",
    description: "Complete garden transformation with native Zimbabwean flora."
  }
]

export default function ExploreFeed() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedProject, setSelectedProject] = useState<typeof MOCK_PROJECTS[0] | null>(null)

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Editorial Header */}
      <header className="p-6 pb-2 sticky top-0 bg-background/80 backdrop-blur-md z-50 space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
             <Badge variant="outline" className="w-fit bg-primary/5 text-primary text-[8px] font-black uppercase tracking-[0.2em] mb-1 border-primary/10">
               Elite Verified
             </Badge>
             <h1 className="text-4xl font-headline font-bold text-primary italic leading-none">The Discovery</h1>
          </div>
          <button className="h-12 w-12 glass-morphism rounded-2xl flex items-center justify-center text-primary active:scale-95 transition-transform">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search by trade or location..." 
            className="pl-12 h-14 rounded-2xl border-none bg-primary/5 shadow-inner focus-visible:ring-1 ring-primary/20 placeholder:text-primary/30"
          />
        </div>

        {/* Liquid Pill Navigation */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-full whitespace-nowrap font-bold text-xs transition-all duration-300",
                  isActive 
                    ? "bg-primary text-background shadow-lg shadow-primary/20" 
                    : "bg-primary/5 text-primary hover:bg-primary/10"
                )}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {cat.name}
              </button>
            )
          })}
        </div>
      </header>

      {/* Masonry Discovery Grid */}
      <main className="px-4 columns-2 gap-4 space-y-4 mt-6">
        {MOCK_PROJECTS.map((project, i) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="break-inside-avoid relative"
          >
            <div 
              className="group cursor-pointer rounded-[2.5rem] overflow-hidden glass-morphism relative"
              onClick={() => setSelectedProject(project)}
            >
              {/* Before/After Logic - Simulated with Hover for this Prototype */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image 
                  src={project.after} 
                  alt={project.title} 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  data-ai-hint="artisan project"
                />
                
                {/* Save to Favorites Heart */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(project.id)
                  }}
                  className="absolute top-4 right-4 h-10 w-10 glass-morphism rounded-full flex items-center justify-center text-white active:scale-90 transition-transform z-10"
                >
                  <Heart className={cn("h-5 w-5", favorites.includes(project.id) ? "fill-red-500 text-red-500" : "text-white")} />
                </button>

                {/* AI Micro-Label Glassmorphism Overlay */}
                <div className="absolute bottom-4 inset-x-4 p-3 glass-morphism rounded-2xl">
                  <p className="text-[10px] font-black text-primary uppercase leading-tight line-clamp-1">{project.title}</p>
                </div>
              </div>

              <div className="p-4 bg-white/60">
                <div className="flex items-center justify-between gap-2">
                   <div className="flex items-center gap-2 min-w-0">
                      <div className="h-8 w-8 rounded-full border-2 border-accent/20 overflow-hidden relative shrink-0">
                        <Image src={`https://picsum.photos/seed/u${project.id}/50/50`} alt={project.provider} fill className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-primary truncate leading-none mb-0.5 uppercase tracking-tighter">{project.provider}</p>
                        <p className="text-[8px] text-primary/60 font-bold uppercase tracking-widest">{project.distance}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-0.5 text-accent">
                      <Star className="h-3 w-3 fill-current" />
                      <span className="text-[9px] font-black">{project.rating}</span>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </main>

      {/* Expanded Project View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col overflow-y-auto no-scrollbar"
          >
            <div className="relative h-[60vh] w-full shrink-0">
              <Image src={selectedProject.after} alt="Project" fill className="object-cover" />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 left-6 h-12 w-12 glass-morphism rounded-full flex items-center justify-center text-white"
              >
                <ArrowRight className="h-6 w-6 rotate-180" />
              </button>
              
              <div className="absolute bottom-10 left-6 right-6 flex items-end justify-between">
                <div>
                  <Badge className="bg-accent text-accent-foreground font-black text-[10px] uppercase mb-4 px-4 py-1.5 shadow-xl">
                    Elite Work
                  </Badge>
                  <h2 className="text-5xl font-headline font-bold text-white leading-none tracking-tighter drop-shadow-2xl">
                    {selectedProject.title}
                  </h2>
                </div>
                <div className="h-16 w-16 glass-morphism rounded-full flex items-center justify-center text-white">
                  <Star className="h-6 w-6 fill-accent text-accent" />
                </div>
              </div>
            </div>

            <div className="flex-1 bg-background rounded-t-[3rem] -mt-8 relative p-8 space-y-10">
              <div className="flex items-center justify-between gap-6 pb-6 border-b border-primary/10">
                 <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full border-4 border-accent/20 overflow-hidden relative">
                       <Image src={`https://picsum.photos/seed/u${selectedProject.id}/100/100`} alt="Pro" fill className="object-cover" />
                    </div>
                    <div>
                       <h3 className="font-headline text-2xl font-bold text-primary">{selectedProject.provider}</h3>
                       <p className="text-xs text-primary/60 font-bold uppercase tracking-[0.2em]">{selectedProject.distance} • Verified Expert</p>
                    </div>
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-primary opacity-60 uppercase">Starting At</span>
                    <span className="text-3xl font-black text-primary tracking-tighter leading-none">{selectedProject.price}</span>
                 </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-primary/40 uppercase tracking-[0.3em]">AI Professional Summary</h4>
                <p className="text-lg text-primary/80 leading-relaxed font-headline italic">
                  "{selectedProject.description}"
                </p>
              </div>

              {/* The Catalog Bridge */}
              <div className="p-8 bg-primary text-background rounded-[2.5rem] shadow-2xl space-y-6">
                 <div className="flex justify-between items-center">
                    <div>
                       <h4 className="text-xl font-headline font-bold">Request this Service</h4>
                       <p className="text-xs opacity-80">Includes materials assessment and 3-month guarantee.</p>
                    </div>
                    <Badge variant="outline" className="text-background border-background/20 font-black uppercase text-[10px] px-3">
                       Limited Slots
                    </Badge>
                 </div>
                 <button className="w-full h-16 bg-accent text-accent-foreground rounded-2xl font-black text-lg uppercase flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:shadow-xl hover:shadow-accent/20">
                    Book Service Now <ArrowRight className="h-5 w-5" />
                 </button>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-20">
                 <button className="h-14 glass-morphism rounded-2xl font-bold text-primary flex items-center justify-center gap-2">
                    <Heart className="h-4 w-4" /> Save Work
                 </button>
                 <button className="h-14 glass-morphism rounded-2xl font-bold text-primary flex items-center justify-center gap-2">
                    View Portfolio
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation />
    </div>
  )
}
