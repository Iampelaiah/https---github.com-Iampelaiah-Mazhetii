"use client"

import { Navigation } from "@/components/Navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Settings, CreditCard, History, Bell, LogOut, ChevronRight, Star } from "lucide-react"

const profileSections = [
  { id: "payments", label: "Payment Methods", icon: CreditCard, detail: "Visa ending in 4242" },
  { id: "history", label: "Job History", icon: History, detail: "12 jobs completed" },
  { id: "notifications", label: "Notification Settings", icon: Bell, detail: "Push, SMS" },
  { id: "settings", label: "Account Settings", icon: Settings, detail: "" },
]

export default function Profile() {
  return (
    <div className="min-h-screen p-6">
      <header className="pt-10 pb-8 flex flex-col items-center text-center space-y-4">
        <Avatar className="h-28 w-28 border-4 border-primary shadow-xl">
          <AvatarImage src="https://picsum.photos/seed/user_me/200/200" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-headline font-bold">Johnathan Doe</h1>
          <p className="text-muted-foreground">Certified Plumber & Handyman</p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center px-4 py-2 bg-card rounded-2xl border border-border">
            <span className="text-xl font-bold">4.9</span>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-2 w-2 fill-accent text-accent" />)}
            </div>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-tighter">Rating</span>
          </div>
          <div className="flex flex-col items-center px-4 py-2 bg-card rounded-2xl border border-border">
            <span className="text-xl font-bold">124</span>
            <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-tighter">Jobs Done</span>
          </div>
        </div>
      </header>

      <div className="space-y-4">
        {profileSections.map((section) => (
          <Card key={section.id} className="border-border hover:shadow-md transition-shadow active:scale-[0.98] cursor-pointer overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <section.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm">{section.label}</h3>
                {section.detail && <p className="text-xs text-muted-foreground">{section.detail}</p>}
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Card>
        ))}
        
        <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 mt-6 gap-2 h-12 rounded-xl">
          <LogOut className="h-4 w-4" /> Log Out
        </Button>
      </div>

      <Navigation />
    </div>
  )
}
