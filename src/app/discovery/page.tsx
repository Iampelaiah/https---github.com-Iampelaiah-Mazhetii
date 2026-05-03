
"use client"

import { Navigation } from "@/components/Navigation"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Navigation as NavIcon, Star, Filter, Heart, ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const MOCK_PROJECTS = [
  { 
    id: 1, 
    title: "Modern Bathroom Renovation", 
    provider: "Thabo's Plumbing", 
    image: "https://picsum.photos/seed/project1/600/800",
    tags: ["Plumbing", "Interiors"],
    rating: 4.9,
    isVerified: true
  },
  { 
    id: 2, 
    title: "Emergency Pipe Fix", 
    provider: "QuickRepair Pros", 
    image: "https://picsum.photos/seed/project2/600/400",
    tags: ["Maintenance"],
    rating: 4.7,
    isVerified: true
  },
  { 
    id: 3, 
    title: "Exterior House Paint", 
    provider: "Maria's Paints", 
    image: "https://picsum.photos/seed/project3/600/700",
    tags: ["Painting"],
    rating: 4.8,
    isVerified: false
  },
  { 
    id: 4, 
    title: "Decorative Security Gate", 
    provider: "Iron Artisan", 
    image: "https://picsum.photos/seed/project4/600/900",
    tags: ["Welding"],
    rating: 4.9,
    isVerified: true
  }
]

export default function ExploreFeed() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background pb-28">
      <header className="p-6 pb-2 space-y-4 sticky top-0 bg-background/80 backdrop-blur-xl z-50">
        <div className="flex justify-between items-end">
          <div>
            <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2 uppercase tracking-widest">
              Verified Marketplace
            </Badge>
            <h1 className="text-3xl font-headline font-bold text-primary italic">Explore Results</h1>
          </div>
          <button className="h-10 w-10 bg-card rounded-xl border border-border shadow-sm flex items-center justify-center">
            <Filter className="h-4 w-4 text-primary" />
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search verified work nearby..." 
            className="pl-10 h-12 rounded-2xl border-none bg-muted shadow-inner"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {["All", "Plumbing", "Painting", "Electrical", "Gardening"].map((cat) => (
            <Badge key={cat} variant="outline" className="px-4 py-1.5 rounded-full whitespace-nowrap border-primary/20 hover:bg-primary/5 cursor-pointer">
              {cat}
            </Badge>
          ))}
        </div>
      </header>

      <main className="px-4 columns-2 gap-4 space-y-4 mt-4">
        {MOCK_PROJECTS.map((project) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: project.id * 0.1 }}
            className="break-inside-avoid"
          >
            <Card className="border-none shadow-sm overflow-hidden rounded-[2rem] bg-card hover:shadow-xl transition-shadow group">
              <div className="relative">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  width={300} 
                  height={400} 
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500" 
                  data-ai-hint="artisan project"
                />
                <button className="absolute top-4 right-4 h-8 w-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors">
                  <Heart className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-4">
                   <Badge className="bg-white/90 text-primary text-[8px] font-black uppercase backdrop-blur-sm border-none">
                     {project.tags[0]}
                   </Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-bold text-sm leading-tight line-clamp-2">{project.title}</h3>
                
                <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="h-6 w-6 rounded-full bg-muted shrink-0 overflow-hidden relative">
                      <Image src={`https://picsum.photos/seed/p${project.id}/50/50`} alt={project.provider} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-primary truncate leading-none mb-0.5">{project.provider}</p>
                      <div className="flex items-center gap-1 text-[8px] text-muted-foreground font-black uppercase tracking-tighter">
                        <Star className="h-2 w-2 fill-accent text-accent" />
                        {project.rating}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3 w-3 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </main>

      <Navigation />
    </div>
  )
}
