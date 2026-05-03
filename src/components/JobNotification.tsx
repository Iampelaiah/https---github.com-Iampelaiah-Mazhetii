"use client"

import { useEffect, useState } from "react"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Briefcase, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function JobNotification() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Simulate a real-time notification after 5 seconds
    const timer = setTimeout(() => {
      setShow(true)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="fixed top-20 left-4 right-4 z-[100] max-w-sm mx-auto"
        >
          <Alert className="bg-accent border-none shadow-2xl shadow-accent/20">
            <Briefcase className="h-5 w-5 text-accent-foreground" />
            <div className="flex justify-between items-start w-full">
              <div>
                <AlertTitle className="text-accent-foreground font-bold">New Job Nearby!</AlertTitle>
                <AlertDescription className="text-accent-foreground/80">
                  Urgent plumbing repair needed at 12th St. (0.4km away)
                </AlertDescription>
              </div>
              <button onClick={() => setShow(false)} className="p-1">
                <X className="h-4 w-4 text-accent-foreground/50" />
              </button>
            </div>
          </Alert>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
