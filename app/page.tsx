import { Navbar } from "@/components/navbar"
import { MasterpieceCard } from "@/components/masterpiece-card"
import { ArrowDown } from "lucide-react"

const masterpieces = [
  {
    title: "The Urban Pulse",
    category: "Commercial",
    year: "2024",
    thumbnail: "/urban-cinematography-neon-lights.jpg",
  },
  {
    title: "Eternal Horizon",
    category: "Short Film",
    year: "2023",
    thumbnail: "/scenic-mountain-landscape-cinematic.jpg",
  },
  {
    title: "Velocity",
    category: "Automotive",
    year: "2024",
    thumbnail: "/sports-car-motion-blur-cinematography.jpg",
  },
  {
    title: "Digital Nomad",
    category: "Documentary",
    year: "2023",
    thumbnail: "/person-working-in-remote-nature-office.jpg",
  },
  {
    title: "Midnight Echoes",
    category: "Music Video",
    year: "2024",
    thumbnail: "/moody-stage-lighting-music-performance.jpg",
  },
  {
    title: "Liquid Gold",
    category: "Product Video",
    year: "2022",
    thumbnail: "/abstract-liquid-macro-cinematography.jpg",
  },
  {
    title: "Beyond the Frame",
    category: "Art Film",
    year: "2024",
    thumbnail: "/conceptual-artistic-film-visual.jpg",
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-background selection:bg-white selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-end px-6 md:px-12 pb-20">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-9xl font-bold tracking-tighter leading-[0.85] mb-8">
            CRAFTING <br />
            <span className="italic text-muted-foreground">VISUAL</span> STORIES
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed">
            Independent Videographer & Senior Editor specializing in high-end cinematic experiences. Blending technical
            precision with emotional storytelling to create timeless masterpieces.
          </p>
        </div>
        <div className="mt-20 flex items-center gap-4 animate-bounce opacity-40">
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ArrowDown size={14} />
        </div>
      </section>

      {/* Selected Work Section */}
      <section id="work" className="py-20 border-t border-white/10">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
          <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-muted-foreground">
            Selected Masterpieces (07)
          </h2>
          <span className="text-xs opacity-40">15—25 Collection</span>
        </div>

        <div className="flex flex-col">
          {masterpieces.map((work, index) => (
            <MasterpieceCard key={index} {...work} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 px-6 md:px-12 bg-white text-black">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none">
              Engineering <br /> Emotion
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed">
              Based in Indonesia, I work with global brands and creative agencies to deliver film-grade content. My
              process involves deep collaboration from pre-production to the final color grade, ensuring every frame
              serves the narrative.
            </p>
          </div>
          <div className="flex flex-col justify-end gap-12">
            <div className="grid grid-cols-2 gap-8 text-sm uppercase tracking-widest font-bold">
              <div className="flex flex-col gap-4">
                <span className="opacity-40">Capabilities</span>
                <ul className="flex flex-col gap-2">
                  <li>Directing</li>
                  <li>Cinematography</li>
                  <li>Post-Production</li>
                  <li>Color Grading</li>
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <span className="opacity-40">Tools</span>
                <ul className="flex flex-col gap-2">
                  <li>DaVinci Resolve</li>
                  <li>Premiere Pro</li>
                  <li>After Effects</li>
                  <li>RED / ARRI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-6 md:px-12 border-t border-white/10">
        <div className="flex flex-col items-center text-center gap-12">
          <h2 className="text-5xl md:text-[12vw] font-bold tracking-tighter uppercase leading-none">
            LET&apos;S SHOOT.
          </h2>
          <a
            href="mailto:hello@example.com"
            className="text-2xl md:text-4xl font-light hover:opacity-50 transition-opacity underline underline-offset-8"
          >
            hello@professional.com
          </a>
          <div className="flex gap-8 text-xs uppercase tracking-widest opacity-60 mt-12">
            <a href="#" className="hover:opacity-100">
              Instagram
            </a>
            <a href="#" className="hover:opacity-100">
              Vimeo
            </a>
            <a href="#" className="hover:opacity-100">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 md:px-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[10px] uppercase tracking-widest">
        <span>© 2025 All Rights Reserved</span>
        <span>Built for Professionals</span>
        <div className="flex gap-4">
          <span>Imprint</span>
          <span>Privacy</span>
        </div>
      </footer>
    </main>
  )
}
