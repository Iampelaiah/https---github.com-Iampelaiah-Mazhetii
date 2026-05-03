"use client"

import { Navigation } from "@/components/Navigation"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Navigation as NavIcon, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

const MOCK_LOCATIONS = [
  { id: 1, lat: 45, lng: 45, name: "David's Carpentry", rating: 4.5, dist: "0.5km" },
  { id: 2, lat: 30, lng: 60, name: "Maria's Paints", rating: 4.9, dist: "1.2km" },
  { id: 3, lat: 70, lng: 20, name: "Fast Fix Electrical", rating: 4.2, dist: "2.1km" },
]

export default function Discovery() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="relative h-screen w-full bg-muted overflow-hidden">
      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-[#e5e5f7]" style={{ backgroundImage: "radial-gradient(#A86F5C 0.5px, #F7F3F1 0.5px)", backgroundSize: "20px 20px" }}>
        {/* Mock Map Pins */}
        {MOCK_LOCATIONS.map((loc) => (
          <div 
            key={loc.id} 
            className="absolute p-2 bg-white rounded-full shadow-lg border-2 border-primary animate-bounce cursor-pointer"
            style={{ top: `${loc.lat}%`, left: `${loc.lng}%` }}
          >
            <MapPin className="h-5 w-5 text-primary" />
          </div>
        ))}
      </div>

      <header className="absolute top-6 left-6 right-6 z-10 space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search providers in this area..." 
            className="pl-10 h-12 rounded-full border-none bg-white/90 backdrop-blur shadow-lg"
          />
        </div>
      </header>

      <div className="absolute bottom-24 left-6 right-6 z-10 overflow-x-auto flex gap-4 no-scrollbar pb-2">
        {MOCK_LOCATIONS.map((loc) => (
          <Card key={loc.id} className="min-w-[280px] bg-white/95 backdrop-blur border-none shadow-xl overflow-hidden p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg font-headline">{loc.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span>{loc.rating}</span>
                </div>
              </div>
              <Badge variant="outline" className="border-primary/30 text-primary">
                {loc.dist}
              </Badge>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-primary text-white h-10 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                <NavIcon className="h-4 w-4" /> Directions
              </button>
              <button className="h-10 w-10 border border-border rounded-lg flex items-center justify-center">
                <Star className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Navigation />
    </div>
  )
}
