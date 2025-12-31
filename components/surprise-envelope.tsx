"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, MailOpen, X } from "lucide-react"
import { Fireworks } from "./fireworks"

interface SurpriseEnvelopeProps {
  message: string
  enabled?: boolean
  photos?: string[]
  bgPhoto?: string
}

export function SurpriseEnvelope({ message, enabled = true, photos, bgPhoto }: SurpriseEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showNotice, setShowNotice] = useState<string | null>(null)
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  const [showFireworksMessage, setShowFireworksMessage] = useState<string | null>(null)
  const fireworksTimersRef = useRef<number[]>([])

  const photoIndex = useCallback(
    (p: string | null) => {
      if (!photos || !p) return -1
      return photos.findIndex((x) => x === p)
    },
    [photos]
  )

  const showPrev = useCallback(() => {
    if (!photos || !selectedPhoto) return
    const idx = photoIndex(selectedPhoto)
    if (idx > 0) setSelectedPhoto(photos[idx - 1])
  }, [photos, selectedPhoto, photoIndex])

  const showNext = useCallback(() => {
    if (!photos || !selectedPhoto) return
    const idx = photoIndex(selectedPhoto)
    if (idx >= 0 && idx < photos.length - 1) setSelectedPhoto(photos[idx + 1])
  }, [photos, selectedPhoto, photoIndex])

  const downloadPhoto = useCallback((url?: string) => {
    if (!url) return
    const a = document.createElement("a")
    a.href = url
    a.download = url.split("/").pop() || "photo.jpg"
    document.body.appendChild(a)
    a.click()
    a.remove()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedPhoto) setSelectedPhoto(null)
        else if (isOpen) setIsOpen(false)
      }
      if (e.key === "ArrowLeft") showPrev()
      if (e.key === "ArrowRight") showNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selectedPhoto, isOpen, showPrev, showNext])

  // clear fireworks timers when modal closes
  useEffect(() => {
    if (!isOpen) {
      fireworksTimersRef.current.forEach((id) => clearTimeout(id))
      fireworksTimersRef.current = []
      setShowFireworksMessage(null)
    }
  }, [isOpen])

  return (
    <div className="flex flex-col items-center justify-center gap-6 my-12 relative z-20">
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0, rotate: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (!enabled) {
                setShowNotice("The countdown is still running...")
                window.setTimeout(() => setShowNotice(null), 2000)
                return
              }

              setIsOpen(true)
            }}
            className="group relative flex flex-col items-center gap-4 cursor-pointer"
          >
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-shadow group-hover:shadow-[0_0_50px_rgba(212,175,55,0.6)]">
              <MailOpen className="w-10 h-10 text-primary-foreground" />
            </div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Open Surprise</span>

            <motion.div
              animate={{ y: [-8, -20], opacity: [0, 1, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.2 }}
              className="absolute -top-4 -left-4"
            >
              <Heart className="w-4 h-4 text-primary fill-primary" />
            </motion.div>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          >
            <div className="relative mx-auto max-w-2xl w-full">
              {showFireworksMessage && (
                <Fireworks className="fixed inset-0 pointer-events-none z-40" message={showFireworksMessage} />
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white hover:text-primary transition-colors z-30"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative z-20 mx-auto max-w-xl bg-black/85 p-6 md:p-8 rounded-2xl border border-primary/30 shadow-[0_12px_60px_rgba(0,0,0,0.7)] backdrop-blur-md">
                <div className="flex flex-col items-center text-center gap-6">
                  <Heart className="w-12 h-12 text-primary fill-primary animate-pulse drop-shadow-lg" />

                  {photos && photos.length > 0 && (
                    <div className="w-full overflow-x-auto -mx-2 px-2 py-2">
                      <div className="flex gap-2 items-center">
                        {photos.map((p, i) => (
                          <img
                            key={p}
                            src={p}
                            alt={`thumb-${i}`}
                            onClick={() => setSelectedPhoto(p)}
                            className="w-16 h-10 object-cover rounded-md shrink-0 border border-primary/20 hover:scale-105 transition-transform duration-150 cursor-pointer"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-white text-base md:text-lg font-serif italic leading-relaxed drop-shadow-sm">{message}</div>

                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => {
                        // trigger 2026, then I LOVE YOU; total ~20s
                        setShowFireworksMessage("2026")
                        const t1 = window.setTimeout(() => setShowFireworksMessage("I LOVE YOU"), 6000)
                        const t2 = window.setTimeout(() => setShowFireworksMessage(null), 20000)
                        fireworksTimersRef.current.push(t1 as unknown as number, t2 as unknown as number)
                      }}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold hover:brightness-105 transition"
                    >
                      I read it
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="bg-white/6 text-white px-4 py-2 rounded-md border border-primary/20 hover:bg-white/10 transition"
                    >
                      Close
                    </button>
                  </div>

                  <div className="h-px w-20 bg-primary/30 mt-4" />
                  <p className="text-primary font-bold text-sm uppercase tracking-[0.2em]">Happy New Year 2026</p>
                </div>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/20 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/20 rounded-br-3xl" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNotice && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-card/90 border p-6 rounded-xl text-center shadow-lg">
              <p className="text-lg font-semibold">{showNotice}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen photo preview */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/95 p-4"
          >
            <div className="relative max-w-[90%] max-h-[90%] w-full">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-2 right-2 text-white z-30 bg-black/40 p-2 rounded-full"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.img
                src={selectedPhoto}
                alt="preview"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="mx-auto max-h-[90vh] object-contain rounded-md shadow-lg"
              />
              {/* Prev / Next / Download controls */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 z-40">
                <button
                  onClick={showPrev}
                  className="bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              </div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-40 flex gap-2">
                <button
                  onClick={() => downloadPhoto(selectedPhoto || undefined)}
                  className="bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
                  aria-label="Download photo"
                >
                  ⤓
                </button>
                <button
                  onClick={showNext}
                  className="bg-black/40 text-white p-2 rounded-full hover:bg-black/60"
                  aria-label="Next photo"
                >
                  ›
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
