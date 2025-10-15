"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { ChevronDown } from "lucide-react"

const BODY_TYPES = ["Sedan", "SUV", "Truck", "Coupe", "Convertible", "Hatchback"]

export function FilterBar() {
  const [priceRange, setPriceRange] = useState([0, 100000])
  const [mileageRange, setMileageRange] = useState([0, 150000])
  const [selectedBodyTypes, setSelectedBodyTypes] = useState<string[]>([])

  const toggleBodyType = (type: string) => {
    setSelectedBodyTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const clearFilters = () => {
    setPriceRange([0, 100000])
    setMileageRange([0, 150000])
    setSelectedBodyTypes([])
  }

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-md">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2 bg-transparent">
            Price
            <ChevronDown className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-4">
            <h4 className="font-medium">Price Range</h4>
            <Slider value={priceRange} onValueChange={setPriceRange} max={100000} step={1000} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${priceRange[0].toLocaleString()}</span>
              <span>${priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2 bg-transparent">
            Mileage
            <ChevronDown className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-4">
            <h4 className="font-medium">Mileage Range</h4>
            <Slider value={mileageRange} onValueChange={setMileageRange} max={150000} step={5000} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{mileageRange[0].toLocaleString()} mi</span>
              <span>{mileageRange[1].toLocaleString()} mi</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2 bg-transparent">
            Body Type
            {selectedBodyTypes.length > 0 && (
              <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                {selectedBodyTypes.length}
              </span>
            )}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64">
          <div className="space-y-3">
            <h4 className="font-medium">Body Type</h4>
            {BODY_TYPES.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={type}
                  checked={selectedBodyTypes.includes(type)}
                  onCheckedChange={() => toggleBodyType(type)}
                />
                <label
                  htmlFor={type}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <div className="ml-auto flex gap-2">
        <Button variant="outline" onClick={clearFilters}>
          Clear All
        </Button>
        <Button className="bg-blue-600 hover:bg-blue-700">Apply Filters</Button>
      </div>
    </div>
  )
}
