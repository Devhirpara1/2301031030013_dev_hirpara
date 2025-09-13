import { Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Package, Truck, Home } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

interface OrderSuccessPageProps {
  searchParams: Promise<{ order_id?: string }>
}

async function OrderDetails({ orderId }: { orderId: string }) {
  const supabase = await createClient()

  const { data: order } = await supabase.from("orders").select("*").eq("id", orderId).single()

  const { data: orderItems } = await supabase
    .from("order_items")
    .select(`
      *,
      product:products(*)
    `)
    .eq("order_id", orderId)

  if (!order) {
    return <div>Order not found</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-mono text-sm">{order.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge variant="secondary">{order.status}</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="font-bold">${order.total_amount}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Payment Status</p>
              <Badge variant="outline">{order.payment_status}</Badge>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Shipping Address</p>
            <p className="text-sm">{order.shipping_address}</p>
          </div>

          {orderItems && orderItems.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">Items Ordered</p>
              <div className="space-y-2">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span>
                      {item.product?.name} × {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default async function OrderSuccessPage({ searchParams }: OrderSuccessPageProps) {
  const params = await searchParams
  const orderId = params.order_id

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
          <h1 className="text-3xl font-bold text-green-600">Order Placed Successfully!</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thank you for your order. We've received your order and will process it shortly. You'll receive a
            confirmation email with tracking details.
          </p>
        </div>

        {orderId && (
          <Suspense fallback={<div>Loading order details...</div>}>
            <OrderDetails orderId={orderId} />
          </Suspense>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-6 text-center space-y-2">
              <Package className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Order Processing</h3>
              <p className="text-sm text-muted-foreground">We're preparing your items</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center space-y-2">
              <Truck className="h-8 w-8 text-muted-foreground mx-auto" />
              <h3 className="font-semibold">Shipping</h3>
              <p className="text-sm text-muted-foreground">Your order will be shipped soon</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center space-y-2">
              <Home className="h-8 w-8 text-muted-foreground mx-auto" />
              <h3 className="font-semibold">Delivery</h3>
              <p className="text-sm text-muted-foreground">Delivered to your doorstep</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
