
"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Zap,
  Users,
  MessageSquare,
  Sparkles
} from "lucide-react"
import { motion } from "framer-motion"
import { useUser } from "@/firebase"
import { AuthModal } from "@/components/auth/AuthModal"

const stats = [
  { label: "Active Artisans", value: "500+" },
  { label: "Successful Jobs", value: "12k" },
  { label: "User Rating", value: "4.9/5" },
]

const features = [
  {
    icon: Zap,
    title: "Instant Matching",
    description: "Our AI intelligently connects you with the best-rated professionals nearby in seconds."
  },
  {
    icon: MapPin,
    title: "Real-time Tracking",
    description: "Watch your service provider arrive on our interactive map with live updates."
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Integrated escrow payments ensure you only pay when you're 100% satisfied."
  }
]

export default function LandingPage() {
  const { user } = useUser();
  const router = useRouter();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [targetPath, setTargetPath] = useState("/client/home");

  const handleRoleSelection = (path: string) => {
    if (user) {
      router.push(path);
    } else {
      setTargetPath(path);
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <AuthModal 
        isOpen={authModalOpen} 
        onOpenChange={setAuthModalOpen} 
        targetPath={targetPath} 
      />

      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black font-headline text-primary tracking-tighter">Mazheti</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">How it Works</a>
            <Button 
              className="bg-primary text-white font-bold rounded-xl px-6 h-11"
              onClick={() => handleRoleSelection("/client/home")}
            >
              {user ? "Dashboard" : "Get Started"}
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 text-center md:text-left">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px]">
                  Expert Services Nearby
                </Badge>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-[1.1] tracking-tight"
              >
                The Artisan Hub for <span className="text-primary italic">Expert</span> Results.
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
              >
                Connect with vetted local experts instantly. From emergency plumbing to artistic renovations, Mazheti brings the best skills right to your door.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <Button 
                  size="lg" 
                  className="h-14 px-8 rounded-2xl bg-primary text-white font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform group"
                  onClick={() => handleRoleSelection("/client/home")}
                >
                  Find an Expert <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-8 rounded-2xl font-bold text-lg border-2"
                  onClick={() => handleRoleSelection("/provider/dashboard")}
                >
                  Become a Provider
                </Button>
              </motion.div>
            </div>

            <div className="flex-1 relative w-full h-[600px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8 }}
                className="relative h-full w-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image src="https://picsum.photos/seed/landing/1200/800" alt="App interface" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Rest of Landing Sections... */}
    </div>
  )
}
