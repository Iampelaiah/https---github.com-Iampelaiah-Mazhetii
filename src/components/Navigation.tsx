
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Search, 
  MessageSquare, 
  User,
  LayoutDashboard,
  Calendar,
  Wallet,
  Compass,
  Camera
} from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()
  
  // Role detection logic
  const isProvider = pathname.startsWith('/provider') || 
                     pathname.startsWith('/portfolio') || 
                     pathname.startsWith('/schedule') ||
                     pathname.startsWith('/earnings')

  const clientItems = [
    { href: "/client", label: "Home", icon: Search },
    { href: "/discovery", label: "Explore", icon: Compass },
    { href: "/messages", label: "Chat", icon: MessageSquare },
    { href: "/wallet", label: "Wallet", icon: Wallet },
    { href: "/profile", label: "Profile", icon: User },
  ]

  const providerItems = [
    { href: "/provider", label: "Dashboard", icon: LayoutDashboard },
    { href: "/schedule", label: "Schedule", icon: Calendar },
    { href: "/messages", label: "Chat", icon: MessageSquare },
    { href: "/portfolio", label: "Portfolio", icon: Camera },
    { href: "/profile", label: "Profile", icon: User },
  ]

  const navItems = isProvider ? providerItems : clientItems

  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-white/40 dark:bg-black/40 backdrop-blur-2xl border border-white/30 dark:border-white/10 px-6 py-3 flex justify-between items-center shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] rounded-full w-full max-w-md ring-1 ring-white/10 ring-inset">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300 relative group",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary"
              )}
            >
              <Icon className={cn("h-5 w-5 transition-all", isActive && "stroke-[2.5px]")} />
              <span className={cn(
                "text-[9px] font-bold uppercase tracking-wider transition-all",
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute -bottom-1 h-1 w-1 bg-primary rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
