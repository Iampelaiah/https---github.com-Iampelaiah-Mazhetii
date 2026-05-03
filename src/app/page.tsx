
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/Navigation"
import { Search, MapPin, Star, Filter, Wrench, Brush, Hammer, Zap, Trees, Navigation as NavIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const categories = [
  { id: "plumbing", name: "Plumber", icon: Wrench },
  { id: "painting", name: "Painter", icon: Brush },
  { id: "carpentry", name: "Welder", icon: Hammer },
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
    distance: "1.2 km",
    image: "https://picsum.photos/seed/p1/400/300",
    lat: 35,
    lng: 45
  },
  {
    id: "p2",
    name: "Golden Brushes",
    category: "Painter",
    rating: 4.9,
    reviews: 86,
    distance: "2.5 km",
    image: "https://picsum.photos/seed/p2/400/300",
    lat: 55,
    lng: 65
  },
  {
    id: "p3",
    name: "Sparky Pro",
    category: "Electrician",
    rating: 4.7,
    reviews: 210,
    distance: "0.8 km",
    image: "https://picsum.photos/seed/p3/400/300",
    lat: 25,
    lng: 25
  },
]

export default function Home() {
  const [search, setSearch] = useState("")

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 pt-12 pb-6 space-y-4">
        <h1 className="text-4xl font-headline text-primary font-bold">Mazheti Services</h1>
        <p className="text-muted-foreground">Find local artisans and service experts instantly.</p>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search services..." 
            className="pl-10 h-12 rounded-full border-border bg-card shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <section className="px-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-headline font-bold">Categories</h2>
          <Button variant="ghost" size="sm" className="text-primary gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[80px]">
              <div className="h-14 w-14 rounded-2xl bg-white border border-border flex items-center justify-center text-primary shadow-sm active:bg-accent transition-colors">
                <cat.icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="px-6 mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-headline font-bold">Nearby Experts</h2>
          <Link href="/discovery">
            <span className="text-xs font-bold text-primary uppercase tracking-wider hover:underline">Full Map</span>
          </Link>
        </div>
        <Card className="relative h-56 rounded-[2rem] overflow-hidden border-none shadow-2xl bg-[#f0f4f8] group">
          {/* Mock Map Grid */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(hsl(var(--primary))_1px,transparent_1px)] [background-size:20px_20px]"></div>
          
          {/* Animated Paths */}
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
            <path d="M0 40 Q 100 20 200 80 T 400 40" fill="none" stroke="currentColor" strokeWidth="3" className="text-primary" />
            <path d="M50 0 V 300" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
            <path d="M0 120 H 500" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
          </svg>

          {/* Map Pins */}
          {providers.map((p) => (
            <div 
              key={p.id}
              className="absolute group/pin cursor-pointer transition-all duration-300 hover:scale-125 hover:-translate-y-2"
              style={{ top: `${p.lat}%`, left: `${p.lng}%` }}
            >
              <div className="relative flex flex-col items-center">
                <div className="absolute bottom-full mb-2 bg-white text-primary text-[9px] font-bold px-2 py-1 rounded-full shadow-lg opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap z-10 border border-primary/10">
                  {p.name}
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping group-hover/pin:animate-none"></div>
                  <MapPin className="h-7 w-7 text-primary fill-white drop-shadow-xl" />
                </div>
              </div>
            </div>
          ))}

          {/* User Current Location Indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative h-5 w-5">
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-30"></div>
              <div className="relative h-full w-full bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
            </div>
          </div>

          <div className="absolute bottom-4 right-4">
            <Button size="icon" className="h-10 w-10 rounded-2xl shadow-xl bg-primary text-white hover:rotate-12 transition-transform">
              <NavIcon className="h-5 w-5" />
            </Button>
          </div>
        </Card>
      </section>

      <section className="px-6 mt-auto mb-10 space-y-4">
        <h2 className="text-xl font-headline font-bold">Top Rated Near You</h2>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar -mx-6 px-6">
          {providers.map((provider) => (
            <Link key={provider.id} href={`/provider/${provider.id}`} className="min-w-[280px]">
              <Card className="overflow-hidden border-border hover:shadow-md transition-all h-full bg-white/50 backdrop-blur-sm">
                <CardContent className="p-0 flex flex-col">
                  <div className="relative h-44 w-full">
                    <Image 
                      src={provider.image} 
                      alt={provider.name} 
                      fill 
                      className="object-cover"
                      data-ai-hint="service provider"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-white/90 backdrop-blur text-primary border-none shadow-sm font-bold">
                        <MapPin className="h-3 w-3 mr-1" /> {provider.distance}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-bold text-lg font-headline truncate">{provider.name}</h3>
                      <p className="text-sm text-muted-foreground">{provider.category}</p>
                    </div>
                    <div className="flex items-center mt-4 gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-bold">{provider.rating}</span>
                      <span className="text-sm text-muted-foreground">({provider.reviews} reviews)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Navigation />
    </div>
  )
}
