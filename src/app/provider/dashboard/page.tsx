
"use client"

import { useState } from "react"
import { Navigation } from "@/components/Navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Clock, Sparkles, CheckCircle2, TrendingUp, Star, ArrowRight } from "lucide-react"
import { intelligentJobMatchForProviders } from "@/ai/flows/intelligent-job-match-for-providers"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const MOCK_PROVIDER = { id: "prov_99", skills: ["Plumbing"], availability: "Full-time", preferredServiceArea: "Downtown", rating: 4.9, numberOfReviews: 45 }
const MOCK_JOBS = [
  { id: "job_1", title: "Leaky Faucet in Kitchen", description: "The main kitchen faucet is leaking heavily.", requiredSkills: ["Plumbing"], location: "Downtown Plaza", urgency: "Immediate", budget: "$80 - $120" },
  { id: "job_2", title: "Full Bathroom Remodel", description: "Looking for an expert to redo piping.", requiredSkills: ["Plumbing"], location: "Riverside District", urgency: "Next Week", budget: "$2000 - $3500" }
]

export default function ProviderDashboard() {
  const [matching, setMatching] = useState(false)
  const [matches, setMatches] = useState<any[]>([])
  const { toast } = useToast()

  const runAiMatching = async () => {
    setMatching(true)
    try {
      const result = await intelligentJobMatchForProviders({ providerProfile: MOCK_PROVIDER, jobRequests: MOCK_JOBS })
      setMatches(result.matchedJobs)
    } catch (err) {
      toast({ title: "Matching Error", variant: "destructive" })
    } finally {
      setMatching(false)
    }
  }

  return (
    <div className="p-6 pb-28 min-h-screen bg-background">
      <header className="mb-6 pt-6 flex justify-between items-start">
        <div>
           <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 mb-2">PRO DASHBOARD</Badge>
           <h1 className="text-3xl font-headline font-bold text-primary">Leads & Active</h1>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-center gap-1 text-accent">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-sm font-black">4.9</span>
           </div>
        </div>
      </header>

      <Card className="bg-primary text-white border-none shadow-xl rounded-[2rem] overflow-hidden mb-8">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">Weekly Earnings</span>
              <div className="text-4xl font-black mt-1">$1,240.50</div>
            </div>
            <TrendingUp className="h-5 w-5 opacity-50" />
          </div>
          <div className="flex items-center gap-2 text-xs font-bold bg-white/10 px-3 py-2 rounded-xl w-fit">
            Next Payout: Friday <ArrowRight className="h-3 w-3 ml-2" />
          </div>
        </CardContent>
      </Card>

      <div className="mb-8">
        <Card className="bg-accent/10 border-accent/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> AI Lead Matcher
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={runAiMatching} disabled={matching} className="w-full bg-primary rounded-xl">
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
              <Card key={match.jobId} className="border-accent bg-accent/5">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground text-[10px]">{match.matchScore}% Match</Badge>
                    <span className="text-sm font-bold text-primary">{job.budget}</span>
                  </div>
                  <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground bg-white/80 p-3 rounded-xl italic">"{match.matchReason}"</p>
                  <Button className="w-full mt-4 rounded-xl">View Lead</Button>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>
      </Tabs>
      <Navigation />
    </div>
  )
}
