
"use client"

import { useState } from "react"
import { Navigation } from "@/components/Navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Sparkles, 
  CheckCircle2,
  Info,
  DollarSign,
  MessageSquare,
  TrendingUp,
  Star,
  Wallet,
  ArrowRight
} from "lucide-react"
import { intelligentJobMatchForProviders } from "@/ai/flows/intelligent-job-match-for-providers"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import Link from "next/link"

const MOCK_PROVIDER = {
  id: "prov_99",
  skills: ["Plumbing", "Pipe Fitting", "Emergency Repair"],
  availability: "Full-time",
  preferredServiceArea: "Downtown",
  rating: 4.9,
  numberOfReviews: 45
}

const MOCK_JOBS = [
  {
    id: "job_1",
    title: "Leaky Faucet in Kitchen",
    description: "The main kitchen faucet is leaking heavily and needs immediate repair.",
    requiredSkills: ["Plumbing"],
    location: "Downtown Plaza, Apt 4B",
    urgency: "Immediate",
    budget: "$80 - $120"
  },
  {
    id: "job_2",
    title: "Full Bathroom Remodel",
    description: "Looking for an expert to redo piping for a full bathroom remodel.",
    requiredSkills: ["Plumbing", "Pipe Fitting"],
    location: "Riverside District",
    urgency: "Next Week",
    budget: "$2000 - $3500"
  }
]

export default function ProviderDashboard() {
  const [matching, setMatching] = useState(false)
  const [matches, setMatches] = useState<any[]>([])
  const [selectedJob, setSelectedJob] = useState<any>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const { toast } = useToast()

  const runAiMatching = async () => {
    setMatching(true)
    try {
      const result = await intelligentJobMatchForProviders({
        providerProfile: MOCK_PROVIDER,
        jobRequests: MOCK_JOBS
      })
      setMatches(result.matchedJobs)
    } catch (err) {
      toast({ title: "Matching Error", description: "Failed to run AI job match.", variant: "destructive" })
    } finally {
      setMatching(false)
    }
  }

  return (
    <div className="p-6 pb-28 min-h-screen bg-background">
      <header className="mb-6 pt-6 flex justify-between items-start">
        <div>
           <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2">
              PRO DASHBOARD
           </Badge>
           <h1 className="text-3xl font-headline font-bold text-primary">Leads & Active</h1>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-center gap-1 text-accent">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-black">4.9</span>
           </div>
           <span className="text-[10px] text-muted-foreground uppercase font-bold">Verified Artisan</span>
        </div>
      </header>

      {/* Financial Summary Card (Integrated into Dashboard) */}
      <Link href="/earnings">
        <Card className="bg-primary text-white border-none shadow-xl rounded-[2rem] overflow-hidden mb-8 group cursor-pointer active:scale-[0.98] transition-transform">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Weekly Earnings</span>
                <div className="text-4xl font-black mt-1">$1,240.50</div>
              </div>
              <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/10 px-3 py-2 rounded-xl w-fit">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Next Payout: Friday
              <ArrowRight className="h-3 w-3 ml-2" />
            </div>
          </CardContent>
        </Card>
      </Link>

      <div className="mb-8">
        <Card className="bg-accent/10 border-accent/30 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Lead Matcher
            </CardTitle>
            <CardDescription className="text-xs">Find jobs optimized for your expertise.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={runAiMatching} 
              disabled={matching}
              className="w-full bg-primary hover:bg-primary/90 rounded-xl"
            >
              {matching ? "Analyzing leads..." : "Source Best Matches"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="leads" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="leads" className="rounded-lg">Job Hub</TabsTrigger>
          <TabsTrigger value="active" className="rounded-lg">My Jobs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="leads" className="mt-6 space-y-4">
          {matches.map((match) => {
            const job = MOCK_JOBS.find(j => j.id === match.jobId)
            if (!job) return null
            return (
              <Card key={match.jobId} className="border-accent ring-1 ring-accent/20 bg-accent/5">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground text-[10px] px-2 py-0">
                      {match.matchScore}% Match
                    </Badge>
                    <span className="text-sm font-bold text-primary">{job.budget}</span>
                  </div>
                  <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground bg-white/80 p-3 rounded-xl italic border border-accent/10">
                    "{match.matchReason}"
                  </p>
                  <Button className="w-full mt-2 h-10 rounded-xl" onClick={() => { setSelectedJob(job); setIsDetailOpen(true); }}>View Lead</Button>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <div className="text-center py-20 bg-muted/20 rounded-[2.5rem]">
            <Briefcase className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-bold text-primary">No active jobs</h3>
            <p className="text-xs text-muted-foreground max-w-[200px] mx-auto">Source leads or toggle "Online" status to find work.</p>
          </div>
        </TabsContent>
      </Tabs>

      <Navigation />
    </div>
  )
}
