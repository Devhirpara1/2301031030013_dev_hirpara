import { Suspense } from "react"
import { ProductsGrid } from "@/components/products-grid"
import { ProductFilters } from "@/components/product-filters"
import { Badge } from "@/components/ui/badge"

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams

  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <Badge variant="secondary" className="mb-4">
            Our Products
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Discover Amazing Products</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Browse our carefully curated collection of premium products designed to enhance your lifestyle.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Suspense fallback={<div>Loading filters...</div>}>
              <ProductFilters />
            </Suspense>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <Suspense fallback={<div>Loading products...</div>}>
              <ProductsGrid searchParams={params} />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
