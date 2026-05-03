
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
  Star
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
    description: "The main kitchen faucet is leaking heavily and needs immediate repair. Might need part replacement. The water is pooling under the sink and causing potential damage to the cabinetry.",
    requiredSkills: ["Plumbing"],
    location: "Downtown Plaza, Apt 4B",
    urgency: "Immediate",
    budget: "$80 - $120"
  },
  {
    id: "job_2",
    title: "Full Bathroom Remodel",
    description: "Looking for an expert to redo piping for a full bathroom remodel. Project involves moving the toilet location and installing a double vanity. Blueprints are available.",
    requiredSkills: ["Plumbing", "Pipe Fitting"],
    location: "Riverside District",
    urgency: "Next Week",
    budget: "$2000 - $3500"
  },
  {
    id: "job_3",
    title: "Wall Painting (Living Room)",
    description: "Need a painter for a 15x20 living room. Paint already purchased. Two coats of eggshell finish required. Furniture will be moved to the center of the room.",
    requiredSkills: ["Painting"],
    location: "Suburb Heights",
    urgency: "Flexible",
    budget: "$200"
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

  const handleViewDetails = (job: any) => {
    setSelectedJob(job)
    setIsDetailOpen(true)
  }

  return (
    <div className="p-6 pb-28">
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
           <span className="text-[10px] text-muted-foreground uppercase font-bold">Top Rated</span>
        </div>
      </header>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 gap-3 mb-6">
         <Card className="bg-white/50 border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center justify-center">
               <TrendingUp className="h-4 w-4 text-green-500 mb-1" />
               <span className="text-xl font-black text-primary">$450</span>
               <span className="text-[9px] text-muted-foreground uppercase font-bold">This Week</span>
            </CardContent>
         </Card>
         <Card className="bg-white/50 border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center justify-center">
               <CheckCircle2 className="h-4 w-4 text-primary mb-1" />
               <span className="text-xl font-black text-primary">3</span>
               <span className="text-[9px] text-muted-foreground uppercase font-bold">Active Jobs</span>
            </CardContent>
         </Card>
      </div>

      <div className="mb-6">
        <Card className="bg-primary/5 border-primary/20 shadow-xl shadow-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Lead Matcher
            </CardTitle>
            <CardDescription className="text-xs">Find jobs that fit your specialized skills.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={runAiMatching} 
              disabled={matching}
              className="w-full bg-primary hover:bg-primary/90 rounded-xl"
            >
              {matching ? "Analyzing leads..." : "Find Best Leads"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="leads" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="leads" className="rounded-lg">New Leads</TabsTrigger>
          <TabsTrigger value="active" className="rounded-lg">My Active</TabsTrigger>
        </TabsList>
        
        <TabsContent value="leads" className="mt-6 space-y-4">
          {matches.length > 0 && (
            <div className="space-y-4 mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                <TrendingUp className="h-3 w-3" /> AI Recommended
              </h3>
              {matches.map((match) => {
                const job = MOCK_JOBS.find(j => j.id === match.jobId)
                if (!job) return null
                return (
                  <Card key={match.jobId} className="border-accent ring-1 ring-accent/20 bg-accent/5">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="bg-accent text-accent-foreground text-[10px] px-2 py-0">
                          {match.matchScore}% Score
                        </Badge>
                        <span className="text-sm font-bold text-primary">{job.budget}</span>
                      </div>
                      <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-xs text-muted-foreground bg-white/80 p-3 rounded-xl italic border border-accent/10">
                        "{match.matchReason}"
                      </p>
                      <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-bold uppercase">
                        <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</div>
                        <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.urgency}</div>
                      </div>
                      <Button className="w-full mt-2 h-10 rounded-xl" onClick={() => handleViewDetails(job)}>View Recommendation</Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Public Job Board</h3>
          {MOCK_JOBS.map((job) => (
            <Card key={job.id} className="border-border/50 shadow-sm hover:shadow-md transition-all">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="border-primary/20 text-primary text-[10px] uppercase font-bold">New</Badge>
                  <span className="text-sm font-bold text-primary">{job.budget}</span>
                </div>
                <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map(s => <Badge key={s} variant="secondary" className="text-[9px] px-2 py-0 bg-muted">{s}</Badge>)}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</div>
                  <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.urgency}</div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-10 rounded-xl border-primary/20 text-primary hover:bg-primary/5"
                  onClick={() => handleViewDetails(job)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <div className="text-center py-20 space-y-3 bg-muted/20 rounded-[2.5rem]">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Briefcase className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="font-bold text-primary">No active jobs</h3>
            <p className="text-xs text-muted-foreground max-w-[200px] mx-auto">Toggle your status to "Online" and sources leads to see them here.</p>
            <Button variant="outline" className="mt-4 rounded-xl border-primary/20">Source Leads</Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Job Details Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-none shadow-2xl p-0 overflow-hidden">
          {selectedJob && (
            <>
              <div className="bg-primary/5 p-6 pb-4">
                <DialogHeader>
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Info className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Lead Details</span>
                  </div>
                  <DialogTitle className="font-headline text-2xl text-primary leading-tight">
                    {selectedJob.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs mt-1">
                    Verified Job • 0.4km away
                  </DialogDescription>
                </DialogHeader>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">AI Refined Request</h4>
                  <p className="text-sm text-foreground/80 leading-relaxed bg-muted/30 p-4 rounded-2xl">
                    {selectedJob.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Proposed Budget</h4>
                    <div className="flex items-center gap-1.5 text-primary">
                      <DollarSign className="h-3.5 w-3.5" />
                      <span className="font-bold text-sm">{selectedJob.budget}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Client Urgency</h4>
                    <div className="flex items-center gap-1.5 text-primary">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="font-bold text-sm">{selectedJob.urgency}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Location</h4>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{selectedJob.location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.requiredSkills.map((skill: string) => (
                      <Badge key={skill} variant="secondary" className="bg-muted text-[10px] px-2 py-0.5">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter className="p-6 pt-0 flex flex-col gap-2 sm:flex-col">
                <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20">
                  Send Proposal / Quote
                </Button>
                <Button variant="ghost" className="w-full h-12 rounded-xl gap-2 text-muted-foreground">
                  <MessageSquare className="h-4 w-4" /> Chat with Client
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Navigation />
    </div>
  )
}
