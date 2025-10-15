"use client"

import { useRef } from "react"

const BRANDS = [
  { name: "Ford", color: "bg-blue-600", logo: "F" },
  { name: "BMW", color: "bg-blue-500", logo: "BMW" },
  { name: "Tesla", color: "bg-red-600", logo: "T" },
  { name: "Toyota", color: "bg-red-500", logo: "T" },
  { name: "Honda", color: "bg-gray-700", logo: "H" },
  { name: "Mercedes", color: "bg-gray-600", logo: "MB" },
  { name: "Audi", color: "bg-gray-800", logo: "A" },
  { name: "Chevrolet", color: "bg-yellow-500", logo: "C" },
  { name: "Nissan", color: "bg-gray-900", logo: "N" },
  { name: "Volkswagen", color: "bg-blue-700", logo: "VW" },
]

export function BrandIconRow() {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div className="mb-8">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {BRANDS.map((brand) => (
          <button
            key={brand.name}
            className={`${brand.color} group flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full text-white shadow-md transition-all hover:scale-110 hover:shadow-xl`}
          >
            <span className="text-sm font-bold">{brand.logo}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
