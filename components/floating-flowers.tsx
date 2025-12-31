"use client"

import { motion } from "framer-motion"
import { Flower } from "lucide-react"
import { useEffect, useState } from "react"

export function FloatingFlowers() {
  const [flowers, setFlowers] = useState<{ id: number; x: number; size: number; duration: number; delay: number }[]>([])

  useEffect(() => {
    const newFlowers = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 20,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }))
    setFlowers(newFlowers)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {flowers.map((flower) => (
        <motion.div
          key={flower.id}
          initial={{ y: "110vh", x: `${flower.x}vw`, opacity: 0, rotate: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.6, 0.6, 0],
            rotate: 360,
            x: [`${flower.x}vw`, `${flower.x + (Math.random() * 10 - 5)}vw`],
          }}
          transition={{
            duration: flower.duration,
            delay: flower.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute text-primary/40"
          style={{ width: flower.size, height: flower.size }}
        >
          <Flower className="w-full h-full fill-current" />
        </motion.div>
      ))}
    </div>
  )
}
