"use client"

import { useState } from "react"
import { Navigation } from "@/components/Navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Settings, 
  CreditCard, 
  History, 
  Bell, 
  LogOut, 
  ChevronRight, 
  Heart,
  FileText,
  MapPin,
  ShieldCheck,
  Star
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const MOCK_REQUESTS = [
  { id: "r1", title: "Kitchen Sink Leak", status: "Active", date: "Oct 24", pro: "Thabo's Plumbing" },
  { id: "r2", title: "Living Room Painting", status: "Completed", date: "Oct 20", pro: "Maria's Paints" },
]

export default function ClientProfile() {
  const [requests, setRequests] = useState(MOCK_REQUESTS)

  return (
    <div className="min-h-screen p-6 bg-background pb-28">
      <header className="pt-10 pb-8 flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <Avatar className="h-28 w-28 border-4 border-primary shadow-xl ring-2 ring-primary/20">
            <AvatarImage src="https://picsum.photos/seed/client_me/200/200" />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-1 right-1 h-8 w-8 bg-blue-500 rounded-full border-4 border-background flex items-center justify-center">
            <ShieldCheck className="h-4 w-4 text-white" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <h1 className="text-2xl font-headline font-bold text-primary italic">Alice Munroe</h1>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/10 text-[8px] font-black h-4 uppercase">CLIENT</Badge>
          </div>
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            <MapPin className="h-3 w-3" /> Harare, Zimbabwe
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="flex flex-col items-center px-6 py-2 bg-card rounded-2xl border border-border shadow-sm">
            <span className="text-xl font-bold">12</span>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">Jobs Posted</span>
          </div>
          <div className="flex flex-col items-center px-6 py-2 bg-card rounded-2xl border border-border shadow-sm">
            <span className="text-xl font-bold">4</span>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">Favorites</span>
          </div>
        </div>
      </header>

      <div className="space-y-6 max-w-md mx-auto">
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">My Job History</h2>
            <Link href="/client/chat" className="text-[10px] font-black text-primary uppercase">View All</Link>
          </div>
          
          <div className="space-y-2">
             {requests.map((request) => (
               <Card key={request.id} className="border-none shadow-sm bg-card/50 overflow-hidden hover:bg-white transition-all">
                 <CardContent className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-3 min-w-0">
                     <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                       <FileText className="h-5 w-5" />
                     </div>
                     <div className="min-w-0">
                       <h4 className="text-sm font-bold truncate">{request.title}</h4>
                       <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{request.pro} • {request.date}</p>
                     </div>
                   </div>
                   <Badge className={request.status === 'Active' ? 'bg-green-100 text-green-700 border-none' : 'bg-muted text-muted-foreground border-none'}>
                     {request.status}
                   </Badge>
                 </CardContent>
               </Card>
             ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Account Settings</h2>
          {[
            { id: "favorites", label: "Saved Pros & Work", icon: Heart, detail: "4 saved items", href: "/client/explore" },
            { id: "wallet", label: "Payment Methods", icon: CreditCard, detail: "Visa ending in 4242", href: "/client/wallet" },
            { id: "notifications", label: "Job Alerts", icon: Bell, detail: "On", href: "#" },
            { id: "privacy", label: "Privacy & Security", icon: Settings, detail: "", href: "#" },
          ].map((item) => (
            <Link key={item.id} href={item.href}>
              <Card className="border-none shadow-sm bg-card/50 hover:bg-white transition-all cursor-pointer group mb-2">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 bg-muted rounded-xl flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm">{item.label}</h3>
                    {item.detail && <p className="text-[10px] text-muted-foreground uppercase font-bold">{item.detail}</p>}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>
        
        <Link href="/" className="block w-full">
          <Button variant="ghost" className="w-full text-destructive hover:bg-destructive/10 mt-6 h-12 rounded-xl">
            <LogOut className="h-4 w-4 mr-2" /> Log Out
          </Button>
        </Link>
      </div>

      <Navigation />
    </div>
  )
}
