import Image from "next/image"

const images = [
  {
    url: "/images/b882033b-af14-4a16-9e06-71218f2739b2.jpg",
    alt: "Couple at Decolores Finisher race",
  },
  {
    url: "/images/be549a5d-d894-4995-adcf-ca67cf681fbb.jpg",
    alt: "Couple in red room with sunglasses",
  },
  {
    url: "/images/6120482354657692922.jpg",
    alt: "Outdoor selfie of couple",
  },
  {
    url: "/images/6197508938090530684.jpg",
    alt: "Selfie in nature",
  },
  {
    url: "/images/6172185170963187191.jpg",
    alt: "Couple by blue water",
  },
  {
    url: "/images/b1285e4f-20d9-45b8-8a12-1a35d8cb936a.jpg",
    alt: "Couple swimming",
  },
]

export function PhotoGallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 max-w-5xl mx-auto px-4 pb-20">
      {images.map((img, index) => (
        <div
          key={index}
          className="relative aspect-square overflow-hidden rounded-2xl border-2 border-primary/20 hover:border-primary/50 transition-colors group"
        >
          <Image
            src={img.url || "/placeholder.svg"}
            alt={img.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  )
}
