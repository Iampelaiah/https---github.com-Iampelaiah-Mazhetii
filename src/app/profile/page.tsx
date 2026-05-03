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
  Check
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"

const profileSections = [
  { id: "payments", label: "Payment Methods", icon: CreditCard, detail: "Visa ending in 4242" },
  { id: "history", label: "Job History", icon: History, detail: "12 jobs completed" },
  { id: "notifications", label: "Notification Settings", icon: Bell, detail: "Push, SMS" },
  { id: "settings", label: "Account Settings", icon: Settings, detail: "" },
]

const MOCK_PAYMENTS = [
  { id: "1", type: "Visa", last4: "4242", expiry: "12/26", isDefault: true },
  { id: "2", type: "Mastercard", last4: "8812", expiry: "05/25", isDefault: false },
]

export default function Profile() {
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)
  const [paymentMethods, setPaymentMethods] = useState(MOCK_PAYMENTS)

  const handleSectionClick = (id: string) => {
    if (id === "payments") {
      setIsPaymentDialogOpen(true)
    }
  }

  return (
    <div className="min-h-screen p-6 bg-background">
      <header className="pt-10 pb-8 flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <Avatar className="h-28 w-28 border-4 border-primary shadow-xl ring-2 ring-primary/20">
            <AvatarImage src="https://picsum.photos/seed/user_me/200/200" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-1 right-1 h-6 w-6 bg-accent rounded-full border-2 border-background flex items-center justify-center">
            <Settings className="h-3 w-3 text-accent-foreground" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-headline font-bold text-primary">Johnathan Doe</h1>
          <p className="text-muted-foreground text-sm">Certified Plumber & Handyman</p>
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

      <div className="space-y-4 max-w-md mx-auto">
        {profileSections.map((section) => (
          <Card 
            key={section.id} 
            onClick={() => handleSectionClick(section.id)}
            className="border-border hover:shadow-md transition-all active:scale-[0.98] cursor-pointer overflow-hidden group bg-card/50 backdrop-blur-sm"
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <section.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm">{section.label}</h3>
                {section.detail && <p className="text-xs text-muted-foreground">{section.detail}</p>}
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </CardContent>
          </Card>
        ))}
        
        <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 mt-6 gap-2 h-12 rounded-xl transition-colors">
          <LogOut className="h-4 w-4" /> Log Out
        </Button>
      </div>

      {/* Payment Management Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary">Payment Methods</DialogTitle>
            <DialogDescription>
              Manage your saved cards for secure, instant payments.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            {paymentMethods.map((method) => (
              <div 
                key={method.id}
                className={`p-4 rounded-2xl border-2 flex items-center gap-4 transition-all ${
                  method.isDefault ? 'border-primary bg-primary/5' : 'border-border bg-muted/30'
                }`}
              >
                <div className="h-10 w-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-border">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-sm">{method.type} •••• {method.last4}</p>
                    {method.isDefault && <Check className="h-3 w-3 text-primary" />}
                  </div>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Expires {method.expiry}</p>
                </div>
                {!method.isDefault && (
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" className="w-full h-14 rounded-2xl border-dashed border-2 gap-2 text-muted-foreground hover:text-primary hover:border-primary transition-all">
              <Plus className="h-4 w-4" /> Add New Card
            </Button>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsPaymentDialogOpen(false)} className="w-full h-12 rounded-xl bg-primary text-white font-bold">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Navigation />
    </div>
  )
}
