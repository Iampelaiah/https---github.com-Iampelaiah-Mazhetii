
"use client"

import { Navigation } from "@/components/Navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Wallet, CreditCard, Plus, ArrowUpRight, History } from "lucide-react"
import { Button } from "@/components/ui/button"

const PAYMENTS = [
  { id: 1, label: "Payment to Thabo (Plumbing)", amount: "$120.00", date: "Oct 24", status: "Completed" },
  { id: 2, label: "Escrow Deposit (Bathroom Refurb)", amount: "$500.00", date: "Oct 22", status: "Pending" },
]

export default function ClientWalletPage() {
  return (
    <div className="p-6 pb-28 min-h-screen bg-background">
      <header className="mb-6 pt-6">
        <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2 uppercase tracking-widest">
          Client Wallet
        </Badge>
        <h1 className="text-3xl font-headline font-bold text-primary">Payments</h1>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card className="bg-white border-none shadow-sm p-4">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Escrow Balance</span>
          <div className="text-2xl font-black text-primary">$500.00</div>
        </Card>
        <Card className="bg-white border-none shadow-sm p-4 flex flex-col justify-center items-center gap-1 group cursor-pointer hover:bg-primary transition-colors">
          <Plus className="h-5 w-5 text-primary group-hover:text-white" />
          <span className="text-[10px] font-bold text-muted-foreground group-hover:text-white uppercase tracking-widest">Add Funds</span>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Transaction History</h2>
          <History className="h-4 w-4 text-primary" />
        </div>

        {PAYMENTS.map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-5 bg-white rounded-[2rem] shadow-sm border border-border/10">
            <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
              <CreditCard className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-primary">{p.label}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-muted-foreground font-bold uppercase">{p.date}</span>
                <Badge className={`${p.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'} border-none text-[8px] font-black h-4 px-1.5`}>
                  {p.status}
                </Badge>
              </div>
            </div>
            <div className="text-sm font-black text-primary">
              {p.amount}
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full h-14 rounded-2xl border-dashed border-2 text-muted-foreground hover:text-primary transition-all">
          View All Transactions
        </Button>
      </div>

      <Navigation />
    </div>
  )
}
