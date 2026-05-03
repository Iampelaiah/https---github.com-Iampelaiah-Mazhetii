
"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/Navigation"
import { Search, MapPin, Star, Filter, Wrench, Brush, Hammer, Zap, Trees } from "lucide-react"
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
  },
  {
    id: "p2",
    name: "Golden Brushes",
    category: "Painter",
    rating: 4.9,
    reviews: 86,
    distance: "2.5 km",
    image: "https://picsum.photos/seed/p2/400/300",
  },
  {
    id: "p3",
    name: "Sparky Pro",
    category: "Electrician",
    rating: 4.7,
    reviews: 210,
    distance: "0.8 km",
    image: "https://picsum.photos/seed/p3/400/300",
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
            className="pl-10 h-12 rounded-full border-border bg-card"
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

      <section className="px-6 mt-6 space-y-4">
        <h2 className="text-xl font-headline font-bold">Top Rated Near You</h2>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar -mx-6 px-6 mt-[50vh]">
          {providers.map((provider) => (
            <Link key={provider.id} href={`/provider/${provider.id}`} className="min-w-[280px]">
              <Card className="overflow-hidden border-border hover:shadow-md transition-all h-full">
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
