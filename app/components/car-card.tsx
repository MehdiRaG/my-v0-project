"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import type { Car } from "@/components/featured-listings"

interface CarCardProps {
  car: Car
  onQuickView: () => void
}

export function CarCard({ car, onQuickView }: CarCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        <img
          src={car.image || "/placeholder.svg"}
          alt={`${car.year} ${car.name}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 opacity-0 backdrop-blur-sm transition-all hover:bg-white group-hover:opacity-100"
        >
          <Heart
            className={`h-5 w-5 transition-colors ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`}
          />
        </button>
      </div>

      <div className="p-4">
        <h3 className="mb-1 text-lg font-bold">
          {car.year} {car.name}
        </h3>
        <p className="mb-3 text-2xl font-bold text-blue-600">${car.price.toLocaleString()}</p>

        <div className="mb-4 space-y-1 text-sm text-muted-foreground">
          <p>{car.mileage.toLocaleString()} miles</p>
          <p>{car.location}</p>
        </div>

        <Button onClick={onQuickView} className="w-full bg-blue-600 transition-all hover:bg-blue-700">
          Quick View
        </Button>
      </div>
    </div>
  )
}
