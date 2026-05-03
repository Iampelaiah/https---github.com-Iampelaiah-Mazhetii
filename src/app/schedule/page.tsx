
"use client"

import { Navigation } from "@/components/Navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight } from "lucide-react"

const MOCK_APPOINTMENTS = [
  {
    id: 1,
    client: "Sarah Miller",
    job: "Kitchen Sink Repair",
    time: "10:00 AM",
    date: "Today",
    location: "123 Maple Ave",
    status: "Confirmed"
  },
  {
    id: 2,
    client: "Robert Chen",
    job: "Bathroom Piping",
    time: "2:30 PM",
    date: "Today",
    location: "456 Oak St",
    status: "Pending"
  }
]

export default function SchedulePage() {
  return (
    <div className="p-6 pb-28 min-h-screen bg-background">
      <header className="mb-6 pt-6">
        <Badge variant="secondary" className="bg-primary/5 text-primary text-[9px] font-bold px-2 py-0.5 border-primary/10 mb-2 uppercase tracking-widest">
          Provider Schedule
        </Badge>
        <h1 className="text-3xl font-headline font-bold text-primary">Daily Tasks</h1>
      </header>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Today&apos;s Appointments</h2>
          <CalendarIcon className="h-4 w-4 text-primary" />
        </div>

        {MOCK_APPOINTMENTS.map((apt) => (
          <Card key={apt.id} className="border-none shadow-sm bg-card hover:shadow-md transition-shadow overflow-hidden">
            <CardContent className="p-0">
              <div className="flex">
                <div className="w-1.5 bg-primary" />
                <div className="flex-1 p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-primary" />
                      <span className="text-sm font-bold">{apt.time}</span>
                    </div>
                    <h3 className="font-bold text-primary">{apt.job}</h3>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-medium">
                      <MapPin className="h-3 w-3" />
                      {apt.location} • {apt.client}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {MOCK_APPOINTMENTS.length === 0 && (
          <div className="text-center py-20 bg-muted/20 rounded-[2.5rem]">
             <p className="text-muted-foreground text-sm">No tasks scheduled for today.</p>
          </div>
        )}
      </div>

      <Navigation />
    </div>
  )
}
