import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { BrandIconRow } from "@/components/brand-icon-row"
import { TopDealsCarousel } from "@/components/top-deals-carousel"
import { FilterBar } from "@/components/filter-bar"
import { FeaturedListings } from "@/components/featured-listings"
import { BackToTop } from "@/components/back-to-top"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <Header />

      <main className="mx-auto max-w-[1200px] px-4 py-8">
        <SearchBar />
        <BrandIconRow />
        <TopDealsCarousel />
        <FilterBar />
        <FeaturedListings />
      </main>

      <BackToTop />
    </div>
  )
}
