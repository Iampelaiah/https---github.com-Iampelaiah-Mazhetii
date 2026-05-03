
"use client"

import { Navigation } from "@/components/Navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react"

const TRANSACTIONS = [
  { id: 1, label: "Job #405 - Kitchen Leak", amount: "+$120.00", date: "Today", type: "income" },
  { id: 2, label: "Platform Service Fee", amount: "-$12.00", date: "Today", type: "expense" },
  { id: 3, label: "Job #392 - Pipe Fix", amount: "+$240.00", date: "Yesterday", type: "income" },
]

export default function EarningsPage() {
  return (
    <div className="p-6 pb-28 min-h-screen bg-background">
      <header className="mb-6 pt-6 flex justify-between items-start">
        <div>
          <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2 uppercase tracking-widest">
            Provider Earnings
          </Badge>
          <h1 className="text-3xl font-headline font-bold text-primary">Wallet</h1>
        </div>
        <button className="h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-sm">
          <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
        </button>
      </header>

      {/* Main Balance Card */}
      <Card className="bg-primary text-white border-none shadow-2xl rounded-[2.5rem] overflow-hidden relative mb-8">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet className="h-24 w-24" />
        </div>
        <CardContent className="p-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Current Balance</span>
          <div className="text-5xl font-black mt-2 mb-4 tracking-tighter">$1,240.50</div>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-full font-bold">
              <TrendingUp className="h-3 w-3" />
              +12% this week
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-2">Recent Payouts</h2>
        {TRANSACTIONS.map((tx) => (
          <div key={tx.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border/10">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
              tx.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            }`}>
              {tx.type === 'income' ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-primary">{tx.label}</h4>
              <p className="text-[10px] text-muted-foreground font-bold uppercase">{tx.date}</p>
            </div>
            <div className={`text-sm font-black ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
              {tx.amount}
            </div>
          </div>
        ))}
      </div>

      <Navigation />
    </div>
  )
}
