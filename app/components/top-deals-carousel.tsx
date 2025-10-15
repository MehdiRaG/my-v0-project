"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const SLIDES = [
  {
    id: 1,
    title: "Top Deals",
    subtitle: "Save up to $5,000 on select vehicles",
    image: "/luxury-sports-car-red.jpg",
  },
  {
    id: 2,
    title: "Summer Sale",
    subtitle: "Limited time offers on SUVs",
    image: "/black-suv-car.jpg",
  },
  {
    id: 3,
    title: "Electric Vehicles",
    subtitle: "Go green with our EV collection",
    image: "/white-electric-car.png",
  },
]

export function TopDealsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }

  return (
    <div className="relative mb-8 h-[480px] overflow-hidden rounded-2xl bg-white shadow-lg">
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent">
            <div className="flex h-full flex-col justify-center px-12">
              <h2 className="mb-4 text-5xl font-bold text-white">{slide.title}</h2>
              <p className="mb-6 text-xl text-white/90">{slide.subtitle}</p>
              <Button className="w-fit bg-blue-600 px-8 py-6 text-lg transition-all hover:scale-105 hover:bg-blue-700">
                View Deals
              </Button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all hover:bg-white/40"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all hover:bg-white/40"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
