
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/Navigation"
import { Search, MapPin, Star, Wrench, Brush, Hammer, Zap, Trees, Navigation as NavIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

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

export default function Home() {
  const [search, setSearch] = useState("")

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
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Find local experts instantly</p>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search services..." 
            className="pl-10 h-11 rounded-2xl border-none bg-card shadow-sm ring-1 ring-border/5"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      {/* Main Content Scene */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Categories Section */}
        <section className="px-6 py-2 shrink-0">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold uppercase tracking-tight text-muted-foreground">Categories</h2>
          </div>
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
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-[#F7F3F1]" style={{ 
              backgroundImage: "radial-gradient(#A86F5C 0.5px, transparent 0.5px)", 
              backgroundSize: "32px 32px", 
              opacity: 0.2 
            }}></div>
            
            {/* Map Decorative Elements */}
            <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
              <path d="M0 150 Q 150 50 300 250 T 600 150" fill="none" stroke="#A86F5C" strokeWidth="2" />
              <path d="M100 0 Q 250 150 50 300 T 200 600" fill="none" stroke="#A86F5C" strokeWidth="1.5" />
            </svg>

            {/* Providers as Visual Pins */}
            {providers.map((p) => (
              <div 
                key={p.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ top: `${p.lat}%`, left: `${p.lng}%` }}
              >
                <div className="flex flex-col items-center">
                  <div className="relative mb-[-8px] z-10">
                    <div className="h-14 w-14 rounded-full border-4 border-accent bg-white shadow-xl overflow-hidden ring-2 ring-accent/20">
                      <Image 
                        src={p.image} 
                        alt={p.name} 
                        fill 
                        className="object-cover"
                        data-ai-hint="artisan portrait"
                      />
                    </div>
                  </div>
                  <Badge className="bg-accent text-accent-foreground font-black text-[10px] px-3 py-0.5 rounded-xl shadow-lg border-2 border-white">
                    {p.distance}
                  </Badge>
                </div>
              </div>
            ))}

            {/* User Position - Blue Location Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping"></div>
                <div className="relative filter drop-shadow-[0_4px_8px_rgba(59,130,246,0.5)]">
                  <MapPin className="h-10 w-10 text-blue-600 fill-blue-600" />
                  <div className="absolute top-[20%] left-1/2 -translate-x-1/2 h-3 w-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 z-30">
              <Link href="/discovery">
                <Button size="icon" className="h-11 w-11 rounded-2xl shadow-xl bg-primary text-white">
                  <NavIcon className="h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="absolute top-4 left-4 z-30">
              <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm border-none shadow-sm text-primary font-bold">
                Nearby: {providers.length}
              </Badge>
            </div>
          </div>
        </section>

        {/* Featured Card Carousel */}
        <section className="px-6 pt-4 pb-24 shrink-0 overflow-hidden">
          <div className="flex justify-between items-center mb-3 px-2">
            <h2 className="text-sm font-bold uppercase tracking-tight text-muted-foreground">Top Rated Near You</h2>
            <Link href="/discovery" className="text-[10px] font-black text-primary uppercase tracking-widest">See All</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6">
            {providers.map((provider) => (
              <Link key={provider.id} href={`/provider/${provider.id}`} className="min-w-[280px]">
                <Card className="rounded-[1.5rem] overflow-hidden border-border/40 hover:shadow-xl transition-all h-36 bg-white/60 backdrop-blur-md shadow-sm">
                  <CardContent className="p-0 flex h-full">
                    <div className="relative w-1/3 h-full">
                      <Image 
                        src={`https://picsum.photos/seed/${provider.id}full/400/300`} 
                        alt={provider.name} 
                        fill 
                        className="object-cover"
                        data-ai-hint="artisan"
                      />
                    </div>
                    <div className="flex-1 p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-sm leading-tight truncate pr-2">{provider.name}</h3>
                          <Badge variant="outline" className="text-[8px] px-1 py-0 h-4 border-primary/20 text-primary shrink-0">
                            {provider.distance}
                          </Badge>
                        </div>
                        <p className="text-[10px] text-muted-foreground font-medium">{provider.category}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-accent text-accent" />
                        <span className="text-xs font-bold">{provider.rating}</span>
                        <span className="text-[10px] text-muted-foreground">({provider.reviews})</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Navigation />
    </div>
  )
}
