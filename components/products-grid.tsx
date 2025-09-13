import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import type { Product } from "@/lib/types"

interface ProductsGridProps {
  searchParams: {
    category?: string
    search?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
  }
}

export async function ProductsGrid({ searchParams }: ProductsGridProps) {
  const supabase = await createClient()

  let query = supabase.from("products").select("*")

  // Apply filters
  if (searchParams.category) {
    const categories = searchParams.category.split(",")
    query = query.in("category", categories)
  }

  if (searchParams.search) {
    query = query.or(`name.ilike.%${searchParams.search}%,description.ilike.%${searchParams.search}%`)
  }

  if (searchParams.minPrice) {
    query = query.gte("price", Number.parseFloat(searchParams.minPrice))
  }

  if (searchParams.maxPrice) {
    query = query.lte("price", Number.parseFloat(searchParams.maxPrice))
  }

  // Apply sorting
  if (searchParams.sort) {
    switch (searchParams.sort) {
      case "name-asc":
        query = query.order("name", { ascending: true })
        break
      case "name-desc":
        query = query.order("name", { ascending: false })
        break
      case "price-asc":
        query = query.order("price", { ascending: true })
        break
      case "price-desc":
        query = query.order("price", { ascending: false })
        break
      case "newest":
        query = query.order("created_at", { ascending: false })
        break
      default:
        query = query.order("created_at", { ascending: false })
    }
  } else {
    query = query.order("created_at", { ascending: false })
  }

  const { data: products, error } = await query

  if (error) {
    console.error("Error fetching products:", error)
    return <div>Error loading products</div>
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold mb-2">No products found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {products.length} product{products.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-0">
        <div className="aspect-square relative overflow-hidden rounded-t-lg">
          <img
            src={product.image_url || "/placeholder.svg?height=300&width=300"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && <Badge className="absolute top-2 left-2">Featured</Badge>}
          {product.stock_quantity < 10 && product.stock_quantity > 0 && (
            <Badge variant="destructive" className="absolute top-2 right-2">
              Only {product.stock_quantity} left
            </Badge>
          )}
          {product.stock_quantity === 0 && (
            <Badge variant="secondary" className="absolute top-2 right-2">
              Out of Stock
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-3">
          <div>
            <Badge variant="outline" className="text-xs mb-2">
              {product.category}
            </Badge>
            <h3 className="font-semibold text-sm line-clamp-2 mb-1">{product.name}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
          </div>

          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-xs text-muted-foreground">(4.8)</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">${product.price}</span>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline" asChild>
                <Link href={`/products/${product.id}`}>View</Link>
              </Button>
              <Button size="sm" disabled={product.stock_quantity === 0}>
                <ShoppingCart className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
