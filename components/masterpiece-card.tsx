"use client"

import { useState } from "react"
import { Play } from "lucide-react"

interface MasterpieceProps {
  title: string
  category: string
  year: string
  thumbnail: string
  videoUrl?: string
}

export function MasterpieceCard({ title, category, year, thumbnail }: MasterpieceProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative cursor-pointer overflow-hidden border-b border-white/10 last:border-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between py-12 md:py-20 px-6 md:px-12 gap-6 transition-all duration-700 ease-in-out group-hover:bg-white/[0.02]">
        <div className="flex flex-col gap-2 z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {category} — {year}
          </span>
          <h3 className="text-4xl md:text-7xl font-bold tracking-tighter group-hover:italic transition-all duration-500">
            {title}
          </h3>
        </div>

        <div className="md:w-1/3 aspect-video relative overflow-hidden bg-muted group-hover:scale-105 transition-transform duration-700">
          <img
            src={thumbnail || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="bg-white text-black rounded-full p-4 scale-75 group-hover:scale-100 transition-transform duration-500">
              <Play fill="currentColor" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Background Reveal on Hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out -z-10`}
      />
    </div>
  )
}
