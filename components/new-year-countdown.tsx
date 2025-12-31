"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function NewYearCountdown({ forceFinished }: { forceFinished?: boolean } = {}) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    if (forceFinished) {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      return
    }

    // Setting target to Jan 1, 2026
    const target = new Date("2026-01-01T00:00:00").getTime()

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = target - now

      if (distance < 0) {
        clearInterval(interval)
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [forceFinished])

  return (
    <div className="flex gap-4 md:gap-12 justify-center items-center mb-16 px-4">
      {Object.entries(timeLeft).map(([unit, value], i) => (
        <motion.div
          key={unit}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, type: "spring" }}
          className="flex flex-col items-center"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full group-hover:bg-primary/40 transition-colors" />
            <div className="relative text-4xl md:text-7xl font-black text-primary tabular-nums drop-shadow-[0_0_20px_rgba(255,105,180,0.5)]">
              {value.toString().padStart(2, "0")}
            </div>
          </div>
          <div className="text-[10px] md:text-sm font-bold uppercase tracking-[0.3em] text-accent mt-4 drop-shadow-sm">
            {unit}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
