"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { Car } from "@/components/featured-listings"

interface QuickViewSidebarProps {
  car: Car | null
  onClose: () => void
}

export function QuickViewSidebar({ car, onClose }: QuickViewSidebarProps) {
  useEffect(() => {
    if (car) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [car])

  if (!car) return null

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div
        className="fixed right-0 top-0 z-50 h-full w-full max-w-[400px] overflow-y-auto bg-white shadow-2xl transition-transform duration-300"
        style={{
          animation: "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-4">
          <h2 className="text-xl font-bold">Quick View</h2>
          <button onClick={onClose} className="rounded-full p-2 transition-colors hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 overflow-hidden rounded-lg">
            <img
              src={car.image || "/placeholder.svg"}
              alt={`${car.year} ${car.name}`}
              className="h-64 w-full object-cover"
            />
          </div>

          <h3 className="mb-2 text-2xl font-bold">
            {car.year} {car.name}
          </h3>
          <p className="mb-4 text-3xl font-bold text-blue-600">${car.price.toLocaleString()}</p>

          <div className="mb-6 space-y-2 rounded-lg bg-gray-50 p-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mileage</span>
              <span className="font-medium">{car.mileage.toLocaleString()} miles</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium">{car.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Year</span>
              <span className="font-medium">{car.year}</span>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="mb-3 font-semibold">Description</h4>
            <p className="text-muted-foreground">{car.description}</p>
          </div>

          <div className="mb-6">
            <h4 className="mb-3 font-semibold">Key Features</h4>
            <ul className="space-y-2">
              {car.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <Button className="w-full bg-blue-600 py-6 text-lg hover:bg-blue-700">Contact Seller</Button>
            <Button variant="outline" className="w-full py-6 text-lg bg-transparent">
              Schedule Test Drive
            </Button>
          </div>
        </div>

        <style jsx>{`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
            }
            to {
              transform: translateX(0);
            }
          }
        `}</style>
      </div>
    </>
  )
}
