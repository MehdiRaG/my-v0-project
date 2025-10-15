"use client"

import { useState } from "react"
import { CarCard } from "@/components/car-card"
import { QuickViewSidebar } from "@/components/quick-view-sidebar"

export interface Car {
  id: number
  name: string
  year: number
  price: number
  mileage: number
  location: string
  image: string
  description: string
  features: string[]
}

const CARS: Car[] = [
  {
    id: 1,
    name: "Tesla Model 3",
    year: 2023,
    price: 42990,
    mileage: 5200,
    location: "San Francisco, CA",
    image: "/white-tesla-model-3.png",
    description: "Premium electric sedan with autopilot",
    features: ["Autopilot", "Premium Interior", "Long Range Battery"],
  },
  {
    id: 2,
    name: "BMW X5",
    year: 2022,
    price: 58900,
    mileage: 12400,
    location: "Los Angeles, CA",
    image: "/black-bmw-x5-suv.jpg",
    description: "Luxury SUV with advanced features",
    features: ["Leather Seats", "Panoramic Roof", "Navigation"],
  },
  {
    id: 3,
    name: "Ford F-150",
    year: 2023,
    price: 45200,
    mileage: 8100,
    location: "Austin, TX",
    image: "/blue-ford-f150-truck.jpg",
    description: "Powerful pickup truck for work and play",
    features: ["4WD", "Towing Package", "Crew Cab"],
  },
  {
    id: 4,
    name: "Honda Accord",
    year: 2022,
    price: 28500,
    mileage: 18200,
    location: "Miami, FL",
    image: "/silver-honda-accord-sedan.jpg",
    description: "Reliable sedan with excellent fuel economy",
    features: ["Apple CarPlay", "Backup Camera", "Lane Assist"],
  },
  {
    id: 5,
    name: "Porsche 911",
    year: 2023,
    price: 115000,
    mileage: 2800,
    location: "New York, NY",
    image: "/red-porsche-911-sports-car.jpg",
    description: "Iconic sports car with thrilling performance",
    features: ["Sport Chrono", "Premium Sound", "Carbon Fiber"],
  },
  {
    id: 6,
    name: "Jeep Wrangler",
    year: 2022,
    price: 38900,
    mileage: 15600,
    location: "Denver, CO",
    image: "/green-jeep-wrangler-offroad.jpg",
    description: "Adventure-ready SUV for off-road enthusiasts",
    features: ["4x4", "Removable Top", "Off-Road Package"],
  },
  {
    id: 7,
    name: "Mercedes C-Class",
    year: 2023,
    price: 48500,
    mileage: 6200,
    location: "Seattle, WA",
    image: "/white-mercedes-c-class-sedan.jpg",
    description: "Elegant luxury sedan with cutting-edge tech",
    features: ["MBUX System", "LED Headlights", "Premium Audio"],
  },
  {
    id: 8,
    name: "Toyota RAV4",
    year: 2022,
    price: 32400,
    mileage: 22100,
    location: "Portland, OR",
    image: "/gray-toyota-rav4-suv.jpg",
    description: "Versatile compact SUV for families",
    features: ["AWD", "Safety Sense", "Spacious Interior"],
  },
  {
    id: 9,
    name: "Chevrolet Corvette",
    year: 2023,
    price: 68900,
    mileage: 3400,
    location: "Chicago, IL",
    image: "/yellow-chevrolet-corvette-sports-car.jpg",
    description: "American muscle with supercar performance",
    features: ["V8 Engine", "Performance Exhaust", "Track Mode"],
  },
  {
    id: 10,
    name: "Audi Q7",
    year: 2022,
    price: 62300,
    mileage: 14800,
    location: "Boston, MA",
    image: "/black-audi-q7-suv.jpg",
    description: "Premium three-row SUV with Quattro AWD",
    features: ["Virtual Cockpit", "Third Row", "Quattro AWD"],
  },
  {
    id: 11,
    name: "Mazda CX-5",
    year: 2023,
    price: 29800,
    mileage: 7200,
    location: "Phoenix, AZ",
    image: "/red-mazda-cx5-suv.jpg",
    description: "Stylish crossover with premium feel",
    features: ["Skyactiv Engine", "Bose Audio", "i-Activsense"],
  },
  {
    id: 12,
    name: "Subaru Outback",
    year: 2022,
    price: 34200,
    mileage: 19400,
    location: "Minneapolis, MN",
    image: "/blue-subaru-outback-wagon.jpg",
    description: "Rugged wagon with standard AWD",
    features: ["Symmetrical AWD", "EyeSight", "Roof Rails"],
  },
  {
    id: 13,
    name: "Lexus ES",
    year: 2023,
    price: 44900,
    mileage: 4100,
    location: "Atlanta, GA",
    image: "/silver-lexus-es-sedan.jpg",
    description: "Refined luxury sedan with hybrid option",
    features: ["Mark Levinson Audio", "Hybrid", "Luxury Package"],
  },
  {
    id: 14,
    name: "Volkswagen Golf GTI",
    year: 2022,
    price: 31500,
    mileage: 16200,
    location: "Philadelphia, PA",
    image: "/white-volkswagen-golf-gti-hatchback.jpg",
    description: "Hot hatch with sporty performance",
    features: ["Turbo Engine", "Sport Seats", "Digital Cockpit"],
  },
  {
    id: 15,
    name: "Ram 1500",
    year: 2023,
    price: 52800,
    mileage: 9600,
    location: "Dallas, TX",
    image: "/black-ram-1500-pickup-truck.jpg",
    description: "Capable full-size truck with luxury touches",
    features: ["HEMI V8", "Air Suspension", "Uconnect 5"],
  },
]

export function FeaturedListings() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Featured Listings</h2>
        <p className="text-muted-foreground">Browse our selection of quality vehicles</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARS.map((car) => (
          <CarCard key={car.id} car={car} onQuickView={() => setSelectedCar(car)} />
        ))}
      </div>

      <QuickViewSidebar car={selectedCar} onClose={() => setSelectedCar(null)} />
    </>
  )
}
