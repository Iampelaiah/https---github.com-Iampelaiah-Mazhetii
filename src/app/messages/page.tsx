"use client"

import { Navigation } from "@/components/Navigation"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Send, MoreHorizontal } from "lucide-react"

const MOCK_CHATS = [
  { id: 1, name: "Sarah Miller", lastMsg: "Can you come by at 2 PM tomorrow?", time: "10:30 AM", unread: 2, avatar: "https://picsum.photos/seed/u1/100/100" },
  { id: 2, name: "David Wong", lastMsg: "The plumbing issue is worse now.", time: "Yesterday", unread: 0, avatar: "https://picsum.photos/seed/u2/100/100" },
  { id: 3, name: "Central Mall Management", lastMsg: "Payment for job #405 processed.", time: "Monday", unread: 0, avatar: "https://picsum.photos/seed/u3/100/100" },
]

export default function Messages() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="p-6 pb-2 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-headline font-bold text-primary">Messages</h1>
          <button className="p-2 rounded-full hover:bg-muted"><MoreHorizontal className="h-5 w-5" /></button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search conversations..." 
            className="pl-10 h-10 rounded-full border-border bg-card shadow-sm"
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-2">
        {MOCK_CHATS.map((chat) => (
          <div key={chat.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 cursor-pointer transition-colors rounded-xl mx-2">
            <div className="relative">
              <Avatar className="h-14 w-14 border-2 border-background shadow-sm">
                <AvatarImage src={chat.avatar} />
                <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {chat.unread > 0 && (
                <div className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {chat.unread}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-base truncate">{chat.name}</h3>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{chat.time}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{chat.lastMsg}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border bg-card">
        <div className="flex gap-2 items-center">
          <Input placeholder="Type a message..." className="rounded-full bg-muted border-none h-10" />
          <button className="h-10 w-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      <Navigation />
    </div>
  )
}
