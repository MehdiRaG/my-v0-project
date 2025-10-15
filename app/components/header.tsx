import { Button } from "@/components/ui/button"
import { Car } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Car className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold tracking-tight">AutoHub</h1>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="transition-all hover:scale-105 bg-transparent">
            Account
          </Button>
          <Button className="bg-blue-600 transition-all hover:scale-105 hover:bg-blue-700">List Your Car</Button>
        </div>
      </div>
    </header>
  )
}
