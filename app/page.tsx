import { Fireworks } from "@/components/fireworks"
import { PhotoGallery } from "@/components/photo-gallery"
import { SurpriseGate } from "@/components/surprise-gate"
import { FloatingFlowers } from "@/components/floating-flowers"
import { NewYearCountdown } from "@/components/new-year-countdown"

export default function NewYearPage() {
  const surpriseMessage =
    "Happ New Year, lang! I’m happy because we made it to 2026 together. Thank you for staying with me and loving me. I hope this year brings us more happiness, love, and good memories with bembang eme😆. I’m thankful to have you always. I love youuuu so much lang😘"

  return (
    <main className="relative min-h-screen bg-background overflow-y-auto">
      <Fireworks />
      <FloatingFlowers />

      <div className="relative z-10 pt-20 flex flex-col items-center">
        <div className="text-center px-4 max-w-4xl">
          <NewYearCountdown />

          <h1 className="text-5xl md:text-8xl font-bold mb-8 text-balance text-primary drop-shadow-[0_0_15px_rgba(255,105,180,0.3)] animate-in fade-in slide-in-from-bottom-10 duration-1000">
            Happy New Year 2026
          </h1>

          <SurpriseGate
            message={surpriseMessage}
            photos={[
              "/images/6120482354657692922.jpg",
              "/images/6172185170963187191.jpg",
              "/images/6197508938090530684.jpg",
              "/images/b1285e4f-20d9-45b8-8a12-1a35d8cb936a.jpg",
              "/images/b882033b-af14-4a16-9e06-71218f2739b2.jpg",
              "/images/be549a5d-d894-4995-adcf-ca67cf681fbb.jpg",
            ]}
            bgPhoto="/images/6197508938090530684.jpg"
          />
        </div>

        <PhotoGallery />
      </div>

      <div
        className="fixed inset-0 z-[-1] opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
    </main>
  )
}
