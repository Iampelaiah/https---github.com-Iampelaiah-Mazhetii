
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
  MessageSquare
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
  const [targetPath, setTargetPath] = useState("/client");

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
      {/* Auth Modal */}
      <AuthModal 
        isOpen={authModalOpen} 
        onOpenChange={setAuthModalOpen} 
        targetPath={targetPath} 
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black font-headline text-primary tracking-tighter">Mazheti</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">How it Works</a>
            {!user && (
              <Button 
                variant="ghost" 
                className="font-bold"
                onClick={() => handleRoleSelection("/client")}
              >
                Log In
              </Button>
            )}
            <Button 
              className="bg-primary text-white font-bold rounded-xl px-6 h-11"
              onClick={() => handleRoleSelection("/client")}
            >
              {user ? "Dashboard" : "Get Started"}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px]">
                  Expert Services Nearby
                </Badge>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-headline font-bold text-foreground leading-[1.1] tracking-tight"
              >
                The Artisan Hub for <span className="text-primary italic">Expert</span> Results.
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
              >
                Connect with vetted local experts instantly. From emergency plumbing to artistic renovations, Mazheti brings the best skills right to your door.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <Button 
                  size="lg" 
                  className="h-14 px-8 rounded-2xl bg-primary text-white font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform group"
                  onClick={() => handleRoleSelection("/client")}
                >
                  Find an Expert <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-8 rounded-2xl font-bold text-lg border-2"
                  onClick={() => handleRoleSelection("/provider")}
                >
                  Become a Provider
                </Button>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-8 pt-8 justify-center md:justify-start"
              >
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-black text-primary">{stat.value}</p>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="flex-1 relative w-full aspect-square md:aspect-auto md:h-[600px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8 }}
                className="relative h-full w-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image 
                  src="https://picsum.photos/seed/landing/1200/800" 
                  alt="App interface" 
                  fill 
                  className="object-cover"
                  data-ai-hint="artisan working"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                
                {/* Floating UI Elements */}
                <Card className="absolute top-10 -left-6 md:-left-12 p-4 bg-white/90 backdrop-blur shadow-2xl rounded-2xl border-none">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                    <div>
                      <p className="text-sm font-black">Top Rated</p>
                      <p className="text-[10px] text-muted-foreground font-bold">4.9 Average Rating</p>
                    </div>
                  </div>
                </Card>

                <Card className="absolute bottom-10 -right-6 md:-right-12 p-4 bg-primary text-white shadow-2xl rounded-2xl border-none">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Fast Repair</p>
                      <p className="text-[10px] opacity-80 font-medium">Verified in 5 mins</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em]">Why Mazheti?</h2>
            <p className="text-4xl md:text-5xl font-headline font-bold text-foreground">A Premium Experience for Quality Service</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <Card key={feature.title} className="p-8 border-none shadow-sm hover:shadow-xl transition-all group bg-white rounded-[2rem]">
                <div className="h-16 w-16 rounded-[1.25rem] bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/match/600/400" 
                alt="Process" 
                fill 
                className="object-cover"
                data-ai-hint="collaborative technology"
              />
            </div>
            <div className="flex-1 space-y-10">
              <h2 className="text-4xl font-headline font-bold">Start your journey in <span className="text-primary italic">three simple steps.</span></h2>
              
              <div className="space-y-8">
                {[
                  { title: "Describe your needs", desc: "Post your request with photos and details." },
                  { title: "Smart match", desc: "Our AI finds experts with the right skills and availability." },
                  { title: "Get it done", desc: "Approve the proposal, message your artisan, and track results." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="h-12 w-12 rounded-full border-2 border-primary flex items-center justify-center font-black text-primary shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                      <p className="text-muted-foreground text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                className="h-14 px-8 rounded-2xl bg-foreground text-white font-bold mt-4"
                onClick={() => handleRoleSelection("/client")}
              >
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-4">
              <span className="text-2xl font-black font-headline text-primary">Mazheti</span>
              <p className="text-sm text-muted-foreground max-w-xs">Connecting quality craftsmanship with local demand since 2024.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h5 className="font-bold text-sm">Platform</h5>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="cursor-pointer" onClick={() => handleRoleSelection("/client")}>Find an Expert</li>
                  <li className="cursor-pointer" onClick={() => handleRoleSelection("/provider")}>Post a Job</li>
                  <li className="cursor-pointer" onClick={() => handleRoleSelection("/discovery")}>Map Discovery</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-bold text-sm">Company</h5>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>About Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-bold text-sm">Support</h5>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="cursor-pointer" onClick={() => handleRoleSelection("/messages")}>Help Center</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            <p>© 2024 Mazheti Services Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <span>Twitter</span>
              <span>Instagram</span>
              <span>LinkedIn</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
