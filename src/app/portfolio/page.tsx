
"use client"

import { useState, useRef, useEffect } from "react"
import { Navigation } from "@/components/Navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Sparkles, Image as ImageIcon, ChevronRight, CheckCircle2, SlidersHorizontal, Info } from "lucide-react"
import { analyzeProjectPhoto } from "@/ai/flows/analyze-project-photo"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export default function PortfolioPage() {
  const [step, setStep] = useState<"list" | "camera" | "preview" | "refining">("list")
  const [afterImage, setAfterImage] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [isBeforeAfter, setIsBeforeAfter] = useState(false)
  const { toast } = useToast()
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleCapture = () => {
    // Mock capture
    setAfterImage("https://picsum.photos/seed/project-complete/600/400")
    setStep("preview")
  }

  const runAiAnalysis = async () => {
    setStep("refining")
    try {
      const result = await analyzeProjectPhoto({ photoDataUri: afterImage || "" })
      setDescription(result.description)
      setStep("preview")
    } catch (err) {
      toast({ title: "Analysis Failed", description: "AI couldn't analyze the photo.", variant: "destructive" })
      setStep("preview")
    }
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      {step === "list" && (
        <div className="p-6">
          <header className="pt-6 mb-8 flex justify-between items-end">
            <div>
              <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2 uppercase tracking-widest">
                Portfolio Hub
              </Badge>
              <h1 className="text-3xl font-headline font-bold text-primary italic">The Drop</h1>
            </div>
            <Button onClick={() => setStep("camera")} className="h-12 w-12 rounded-full bg-primary text-white shadow-xl shadow-primary/20">
              <Camera className="h-6 w-6" />
            </Button>
          </header>

          <div className="space-y-6">
            <Card className="bg-accent/5 border-dashed border-2 border-accent/40 rounded-[2rem] p-8 text-center">
              <div className="h-16 w-16 bg-accent/20 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-primary mb-2">Create a Project Drop</h3>
              <p className="text-xs text-muted-foreground mb-6">Capture your latest work. Our AI will tag it, describe it, and push it to the Explore feed.</p>
              <Button onClick={() => setStep("camera")} className="rounded-xl px-8 h-12 gap-2">
                Start Capture <ChevronRight className="h-4 w-4" />
              </Button>
            </Card>

            <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Recent Drops</h2>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="aspect-square relative rounded-3xl overflow-hidden shadow-sm group">
                  <Image 
                    src={`https://picsum.photos/seed/drop${i}/300/300`} 
                    alt="Project" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform"
                    data-ai-hint="artisan work"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[9px] text-white font-bold line-clamp-1">Bathroom Refurb...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === "camera" && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          <div className="p-6 flex justify-between items-center text-white">
            <button onClick={() => setStep("list")} className="text-sm font-bold uppercase tracking-widest">Cancel</button>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Settings</span>
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center relative">
             <div className="w-full aspect-[3/4] bg-neutral-900 overflow-hidden relative">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted />
                <div className="absolute inset-0 border-[20px] border-white/5 pointer-events-none" />
             </div>
          </div>

          <div className="p-10 pb-20 flex flex-col items-center gap-8">
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className={`rounded-full px-6 border-white/20 text-white ${!isBeforeAfter ? 'bg-white/10' : ''}`}
                onClick={() => setIsBeforeAfter(false)}
              >
                Standard
              </Button>
              <Button 
                variant="outline" 
                className={`rounded-full px-6 border-white/20 text-white ${isBeforeAfter ? 'bg-white/10' : ''}`}
                onClick={() => setIsBeforeAfter(true)}
              >
                Before/After
              </Button>
            </div>
            
            <button 
              onClick={handleCapture}
              className="h-20 w-20 rounded-full border-4 border-white flex items-center justify-center"
            >
              <div className="h-16 w-16 bg-white rounded-full active:scale-90 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {step === "preview" && afterImage && (
        <div className="p-6">
          <header className="flex justify-between items-center mb-8">
            <button onClick={() => setStep("camera")} className="text-primary font-bold">Retake</button>
            <h2 className="font-headline text-xl font-bold">Review Drop</h2>
            <button onClick={() => setStep("list")} className="text-primary font-bold">Publish</button>
          </header>

          <div className="space-y-6">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative aspect-[4/3]">
              <Image src={afterImage} alt="Captured Work" fill className="object-cover" />
              <Badge className="absolute top-4 left-4 bg-primary text-white font-bold">AFTER</Badge>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AI Description</h3>
                <button onClick={runAiAnalysis} className="text-[10px] font-black text-primary flex items-center gap-1 group">
                  <Sparkles className="h-3 w-3 fill-primary group-hover:scale-110 transition-transform" />
                  REGENERATE
                </button>
              </div>
              
              <div className="bg-card border-none shadow-sm rounded-3xl p-5 relative">
                <p className="text-sm text-foreground/80 leading-relaxed italic">
                  {description || "Tap 'Regenerate' to let AI write a professional description for this work."}
                </p>
              </div>

              <div className="bg-primary/5 rounded-[2rem] p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-4">
                  <Info className="h-4 w-4 text-primary" />
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Link to Catalog Service?</h4>
                </div>
                <div className="space-y-2">
                   {["Full Pipe Repair", "Emergency Callout"].map((s) => (
                     <button key={s} className="w-full flex justify-between items-center p-3 bg-white rounded-xl border border-border/50 text-sm font-bold group hover:border-primary transition-all">
                       {s}
                       <ChevronRight className="h-4 w-4 opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                     </button>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === "refining" && (
        <div className="fixed inset-0 z-[110] bg-white flex flex-col items-center justify-center p-10 text-center space-y-6">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="h-20 w-20 border-4 border-primary/10 border-t-primary rounded-full"
          />
          <h2 className="text-2xl font-headline font-bold text-primary">AI is analyzing your work...</h2>
          <p className="text-sm text-muted-foreground">Identifying trade, quality, and writing a professional summary for your clients.</p>
        </div>
      )}

      <Navigation />
    </div>
  )
}
