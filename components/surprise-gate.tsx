"use client"

import { useEffect, useState } from "react"
import { SurpriseEnvelope } from "./surprise-envelope"
import { tr } from "date-fns/locale";

export function SurpriseGate({ message, photos, bgPhoto }: { message: string; photos?: string[]; bgPhoto?: string }) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const target = new Date("2026-01-01T00:00:00").getTime()

    const check = () => {
      setEnabled((prev) => prev || Date.now() >= target)
    }

    check()
    const id = setInterval(check, 1000)
    return () => clearInterval(id)
  }, [])

  return <SurpriseEnvelope message={message} enabled={enabled} photos={photos} bgPhoto={bgPhoto} />
}
