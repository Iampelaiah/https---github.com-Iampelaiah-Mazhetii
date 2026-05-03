"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Map as MapIcon, Briefcase, MessageSquare, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home", icon: Search },
  { href: "/discovery", label: "Map", icon: MapIcon },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/messages", label: "Chat", icon: MessageSquare },
  { href: "/profile", label: "Profile", icon: User },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-card/90 backdrop-blur-lg border border-border/50 px-6 py-3 flex justify-between items-center shadow-2xl rounded-full w-full max-w-md">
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
                <span className="absolute -bottom-1 h-1 w-1 bg-primary rounded-full" />
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
