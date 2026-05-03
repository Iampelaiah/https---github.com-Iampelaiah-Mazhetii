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
  MessageSquare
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

export default function JobsPage() {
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
    <div className="p-6">
      <header className="mb-8 pt-6">
        <h1 className="text-3xl font-headline font-bold text-primary">Job Hub</h1>
        <p className="text-muted-foreground">Manage your requests and find new opportunities.</p>
      </header>

      <div className="mb-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Smart Match
            </CardTitle>
            <CardDescription>Intelligently find jobs that fit your profile best.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={runAiMatching} 
              disabled={matching}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {matching ? "Analyzing jobs..." : "Find Best Matches"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="available" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1">
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="my-jobs">My Jobs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="available" className="mt-6 space-y-4">
          {matches.length > 0 && (
            <div className="space-y-4 mb-8">
              <h3 className="font-bold flex items-center gap-2 text-primary">
                <CheckCircle2 className="h-4 w-4" /> Recommended for You
              </h3>
              {matches.map((match) => {
                const job = MOCK_JOBS.find(j => j.id === match.jobId)
                if (!job) return null
                return (
                  <Card key={match.jobId} className="border-accent ring-1 ring-accent/20">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="bg-accent text-accent-foreground">
                          {match.matchScore}% Match
                        </Badge>
                        <span className="text-sm font-bold text-primary">{job.budget}</span>
                      </div>
                      <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-xs text-muted-foreground bg-accent/10 p-2 rounded italic">
                        "{match.matchReason}"
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</div>
                        <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.urgency}</div>
                      </div>
                      <Button className="w-full mt-2 h-9" onClick={() => handleViewDetails(job)}>View Recommendation</Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          <h3 className="font-bold text-muted-foreground">All Nearby Requests</h3>
          {MOCK_JOBS.map((job) => (
            <Card key={job.id} className="border-border">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="border-primary/30 text-primary">New</Badge>
                  <span className="text-sm font-bold text-primary">{job.budget}</span>
                </div>
                <CardTitle className="text-lg font-headline mt-2">{job.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map(s => <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>)}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</div>
                  <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.urgency}</div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-9"
                  onClick={() => handleViewDetails(job)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="my-jobs" className="mt-6">
          <div className="text-center py-12 space-y-3">
            <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Briefcase className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-bold">No active jobs</h3>
            <p className="text-sm text-muted-foreground">Browse and accept new jobs to see them here.</p>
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
                    <span className="text-[10px] font-bold uppercase tracking-widest">Job Details</span>
                  </div>
                  <DialogTitle className="font-headline text-2xl text-primary leading-tight">
                    {selectedJob.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs mt-1">
                    Posted just now • Downtown Area
                  </DialogDescription>
                </DialogHeader>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {selectedJob.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Budget</h4>
                    <div className="flex items-center gap-1.5 text-primary">
                      <DollarSign className="h-3.5 w-3.5" />
                      <span className="font-bold text-sm">{selectedJob.budget}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Urgency</h4>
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
                  Accept Job Proposal
                </Button>
                <Button variant="ghost" className="w-full h-12 rounded-xl gap-2 text-muted-foreground">
                  <MessageSquare className="h-4 w-4" /> Message Client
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
