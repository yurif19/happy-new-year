"use client"

import { useEffect, useRef } from "react"

export function Fireworks({ className, message }: { className?: string; message?: string } = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", resize)
    resize()

    class Particle {
      x: number
      y: number
      color: string
      velocity: { x: number; y: number }
      alpha: number
      friction: number
      gravity: number
      size: number
      type: "normal" | "trail"

      constructor(
        x: number,
        y: number,
        color: string,
        velocity: { x: number; y: number },
        type: "normal" | "trail" = "normal",
      ) {
        this.x = x
        this.y = y
        this.color = color
        this.velocity = velocity
        this.alpha = 1
        this.friction = type === "trail" ? 0.98 : 0.95
        this.gravity = 0.05
        this.size = type === "trail" ? Math.random() * 1.5 : Math.random() * 3 + 1
        this.type = type
      }

      draw() {
        if (!ctx) return
        ctx.save()
        ctx.globalAlpha = this.alpha
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.shadowBlur = 15
        ctx.shadowColor = this.color
        ctx.fill()
        ctx.restore()
      }

      update() {
        this.velocity.x *= this.friction
        this.velocity.y *= this.friction
        this.velocity.y += this.gravity
        this.x += this.velocity.x
        this.y += this.velocity.y
        this.alpha -= 0.01
      }
    }

    const particles: Particle[] = []

    const createFirework = (x: number, y: number) => {
      const patterns = ["heart", "ring", "star", "burst"]
      const pattern = patterns[Math.floor(Math.random() * patterns.length)]
      const particleCount = pattern === "heart" ? 220 : 160

      const hues = [330, 300, 270, 240, 45, 180, 10, 120]
      const isMultiColor = Math.random() < 0.6

      for (let i = 0; i < particleCount; i++) {
        const hue = isMultiColor ? hues[Math.floor(Math.random() * hues.length)] : hues[0]
        const color = `hsl(${hue}, 100%, 75%)`
        let velocity = { x: 0, y: 0 }

        if (pattern === "heart") {
          const t = (i / particleCount) * Math.PI * 2
          const vx = 16 * Math.pow(Math.sin(t), 3)
          const vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
          const pulse = 0.45 + Math.random() * 0.15
          velocity = { x: vx * pulse, y: vy * pulse }
        } else if (pattern === "ring") {
          const angle = ((Math.PI * 2) / particleCount) * i
          const speed = 8 + Math.random() * 2
          velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
        } else if (pattern === "star") {
          const angle = ((Math.PI * 2) / particleCount) * i
          const speed = i % 2 === 0 ? 10 : 5
          velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
        } else {
          const angle = ((Math.PI * 2) / particleCount) * i
          const speed = Math.random() * 12
          velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
        }

        particles.push(new Particle(x, y, color, velocity))
      }
    }

    const createTextFirework = (msg: string) => {
      if (!ctx || !canvas) return
      // offscreen canvas to draw text and sample pixels
      const off = document.createElement("canvas")
      const w = Math.min(canvas.width, 800)
      const h = Math.min(canvas.height, 300)
      off.width = w
      off.height = h
      const octx = off.getContext("2d")!
      octx.clearRect(0, 0, w, h)
      octx.fillStyle = "white"
      // choose font size based on width
      let fontSize = Math.floor(w / (msg.length > 6 ? msg.length : 6))
      fontSize = Math.max(48, Math.min(fontSize, 220))
      octx.font = `bold ${fontSize}px serif`
      octx.textAlign = "center"
      octx.textBaseline = "middle"
      octx.fillText(msg, w / 2, h / 2)

      const img = octx.getImageData(0, 0, w, h)
      const gap = 4
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const idx = (y * w + x) * 4
          if (img.data[idx + 3] > 128) {
            // map to canvas coordinates
            const cx = (x / w) * canvas.width
            const cy = (y / h) * (canvas.height * 0.5) + canvas.height * 0.25
            // small outward velocity
            const angle = Math.random() * Math.PI * 2
            const speed = 1 + Math.random() * 8 // Increased speed
            const color = `hsl(${Math.floor(Math.random() * 360)}, 90%, 65%)`
            particles.push(new Particle(cx, cy, color, { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }))
          }
        }
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, index) => {
        if (particle.alpha > 0) {
          particle.update()
          particle.draw()
        } else {
          particles.splice(index, 1)
        }
      })

      if (message) {
        // on message mode, more frequent text bursts
        if (Math.random() < 0.06) createTextFirework(message)
      } else {
        if (Math.random() < 0.03) {
          createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.7)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className ?? "fixed inset-0 pointer-events-none z-0"}
      style={{ background: "transparent" }}
    />
  )
}
