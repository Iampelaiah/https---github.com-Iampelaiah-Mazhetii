"use client"

import { Navigation } from "@/components/Navigation"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Send, MoreHorizontal, ChevronLeft, Phone, Video, Paperclip, MapPin, Image as ImageIcon, Camera } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

const MOCK_CHATS = [
  { 
    id: 1, 
    name: "Sarah Miller", 
    lastMsg: "Can you come by at 2 PM tomorrow?", 
    time: "10:30 AM", 
    unread: 2, 
    avatar: "https://picsum.photos/seed/u1/100/100",
    messages: [
      { id: 1, text: "Hi, are you available for a quick plumbing job?", sent: false, time: "9:00 AM" },
      { id: 2, text: "Yes, I can help. What's the issue?", sent: true, time: "9:15 AM" },
      { id: 3, text: "Can you come by at 2 PM tomorrow?", sent: false, time: "10:30 AM" },
    ]
  },
  { 
    id: 2, 
    name: "David Wong", 
    lastMsg: "The plumbing issue is worse now.", 
    time: "Yesterday", 
    unread: 0, 
    avatar: "https://picsum.photos/seed/u2/100/100",
    messages: [
      { id: 1, text: "The plumbing issue is worse now.", sent: false, time: "Yesterday" },
    ]
  },
  { 
    id: 3, 
    name: "Central Mall Management", 
    lastMsg: "Payment for job #405 processed.", 
    time: "Monday", 
    unread: 0, 
    avatar: "https://picsum.photos/seed/u3/100/100",
    messages: [
      { id: 1, text: "Payment for job #405 processed.", sent: false, time: "Monday" },
    ]
  },
]

export default function Messages() {
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null)
  const [messageText, setMessageText] = useState("")
  const [showAttachments, setShowAttachments] = useState(false)

  const activeChat = MOCK_CHATS.find(c => c.id === selectedChatId)

  const attachmentOptions = [
    { icon: MapPin, label: "Live Location", color: "bg-blue-500" },
    { icon: ImageIcon, label: "Picture", color: "bg-primary" },
    { icon: Camera, label: "Video", color: "bg-accent" },
  ]

  if (selectedChatId && activeChat) {
    return (
      <div className="flex flex-col h-screen overflow-hidden bg-background">
        {/* Chat Header */}
        <header className="p-4 border-b border-border bg-card/50 backdrop-blur-md flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSelectedChatId(null)}
            className="rounded-full"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Avatar className="h-10 w-10 border border-border shadow-sm">
            <AvatarImage src={activeChat.avatar} />
            <AvatarFallback>{activeChat.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm truncate">{activeChat.name}</h3>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Online</p>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 text-muted-foreground"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 text-muted-foreground"><Video className="h-4 w-4" /></Button>
          </div>
        </header>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
          <div className="flex justify-center my-4">
            <span className="text-[10px] bg-muted px-3 py-1 rounded-full text-muted-foreground font-bold uppercase tracking-widest">
              Today
            </span>
          </div>
          {activeChat.messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-3 rounded-2xl shadow-sm text-sm ${
                msg.sent 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-card text-foreground rounded-tl-none border border-border'
              }`}>
                {msg.text}
                <div className={`text-[9px] mt-1 opacity-70 ${msg.sent ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-card relative">
          <AnimatePresence>
            {showAttachments && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-20 left-4 bg-card border border-border rounded-2xl shadow-xl p-2 flex flex-col gap-1 min-w-[160px] z-50"
              >
                {attachmentOptions.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setShowAttachments(false)}
                    className="flex items-center gap-3 p-3 hover:bg-muted rounded-xl transition-colors text-left"
                  >
                    <div className={`${opt.color} p-2 rounded-lg text-white`}>
                      <opt.icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">{opt.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2 items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setShowAttachments(!showAttachments)}
              className={`rounded-full shrink-0 transition-colors ${showAttachments ? 'bg-muted text-primary' : 'text-muted-foreground'}`}
            >
              <Paperclip className="h-5 w-5" />
            </Button>
            <Input 
              value={messageText}
              onChange={(e) => {
                setMessageText(e.target.value)
                if (showAttachments) setShowAttachments(false)
              }}
              placeholder="Type a message..." 
              className="rounded-full bg-muted border-none h-11 px-6 shadow-inner" 
            />
            <button 
              className="h-11 w-11 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform shrink-0 disabled:opacity-50" 
              disabled={!messageText}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="p-6 pb-2 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-headline font-bold text-primary">Messages</h1>
          <button className="p-2 rounded-full hover:bg-muted"><MoreHorizontal className="h-5 w-5" /></button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search conversations..." 
            className="pl-10 h-11 rounded-2xl border-none bg-card shadow-sm ring-1 ring-border/5"
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-2">
        <div className="px-4 py-2">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">Recent Conversations</h2>
        </div>
        {MOCK_CHATS.map((chat) => (
          <div 
            key={chat.id} 
            onClick={() => setSelectedChatId(chat.id)}
            className="flex items-center gap-4 p-4 hover:bg-muted/50 active:bg-muted cursor-pointer transition-colors rounded-2xl mx-2 mb-1"
          >
            <div className="relative">
              <Avatar className="h-14 w-14 border-2 border-background shadow-md">
                <AvatarImage src={chat.avatar} />
                <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {chat.unread > 0 && (
                <div className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold ring-2 ring-background">
                  {chat.unread}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-sm truncate">{chat.name}</h3>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap font-medium">{chat.time}</span>
              </div>
              <p className={`text-xs truncate ${chat.unread > 0 ? 'text-foreground font-bold' : 'text-muted-foreground'}`}>
                {chat.lastMsg}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Navigation />
    </div>
  )
}
