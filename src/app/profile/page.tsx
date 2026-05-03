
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
  Star, 
  Plus, 
  Trash2,
  Check,
  Store,
  Briefcase,
  ShieldCheck
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

const MOCK_SERVICES = [
  { id: "s1", name: "Emergency Pipe Leak Repair", price: "$45", model: "Starting At" },
  { id: "s2", name: "Full Bathroom Install", price: "$350", model: "Starting At" },
  { id: "s3", name: "Call-out & Assessment", price: "$20", model: "Fixed" },
]

export default function Profile() {
  const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false)
  const [services, setServices] = useState(MOCK_SERVICES)

  return (
    <div className="min-h-screen p-6 bg-background pb-28">
      <header className="pt-10 pb-8 flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <Avatar className="h-28 w-28 border-4 border-primary shadow-xl ring-2 ring-primary/20">
            <AvatarImage src="https://picsum.photos/seed/user_me/200/200" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-1 right-1 h-8 w-8 bg-accent rounded-full border-4 border-background flex items-center justify-center">
            <ShieldCheck className="h-4 w-4 text-accent-foreground" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <h1 className="text-2xl font-headline font-bold text-primary">Johnathan Doe</h1>
            <Badge className="bg-primary/10 text-primary border-none text-[8px] font-black h-4 uppercase">PRO</Badge>
          </div>
          <p className="text-muted-foreground text-sm">Certified Master Plumber • Bulawayo</p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center px-4 py-2 bg-card rounded-2xl border border-border shadow-sm">
            <span className="text-xl font-bold">4.9</span>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-2 w-2 fill-accent text-accent" />)}
            </div>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">Rating</span>
          </div>
          <div className="flex flex-col items-center px-4 py-2 bg-card rounded-2xl border border-border shadow-sm">
            <span className="text-xl font-bold">124</span>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">Jobs Done</span>
          </div>
        </div>
      </header>

      <div className="space-y-6 max-w-md mx-auto">
        <section className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Storefront Catalog</h2>
            <button onClick={() => setIsServiceDialogOpen(true)} className="text-[10px] font-black text-primary uppercase">Manage</button>
          </div>
          
          <div className="space-y-2">
             {services.map((service) => (
               <Card key={service.id} className="border-none shadow-sm bg-card/50 overflow-hidden">
                 <CardContent className="p-4 flex items-center justify-between">
                   <div className="flex items-center gap-3 min-w-0">
                     <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                       <Briefcase className="h-5 w-5" />
                     </div>
                     <div className="min-w-0">
                       <h4 className="text-sm font-bold truncate">{service.name}</h4>
                       <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{service.model}</p>
                     </div>
                   </div>
                   <div className="text-sm font-black text-primary whitespace-nowrap">{service.price}</div>
                 </CardContent>
               </Card>
             ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Business Settings</h2>
          {[
            { id: "payments", label: "Earnings & Payouts", icon: Store, detail: "Automatic transfer enabled" },
            { id: "notifications", label: "Lead Alerts", icon: Bell, detail: "Push, SMS" },
            { id: "account", label: "Security & Account", icon: Settings, detail: "" },
          ].map((item) => (
            <Card key={item.id} className="border-none shadow-sm bg-card/50 hover:bg-white transition-all cursor-pointer group">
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
          ))}
        </section>
        
        <Button variant="ghost" className="w-full text-destructive hover:bg-destructive/10 mt-6 h-12 rounded-xl">
          <LogOut className="h-4 w-4 mr-2" /> Log Out
        </Button>
      </div>

      <Navigation />
    </div>
  )
}
