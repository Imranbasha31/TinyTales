"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Package, Truck, CreditCard, CheckCircle, Clock, MapPin, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
  _id: string;
  orderNumber: string;
  createdAt: string;
  orderStatus: string;
  paymentStatus: string;
  paymentMethod: string;
  paymentReference?: string;
  items: Array<{
    _id: string;
    productId: string;
    name: string;
    slug: string;
    image: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    quantity: number;
    variant?: { name: string; attributes: Record<string, string> };
  }>;
  shippingAddress: {
    fullName: string;
    phone: string;
    houseNumber: string;
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  billingAddress: {
    fullName: string;
    phone: string;
    houseNumber: string;
    street: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  subtotal: number;
  discount: number;
  shippingCharge: number;
  tax: number;
  totalAmount: number;
  couponCode?: string;
  couponDiscount?: number;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered": return "bg-green-100 text-green-800";
    case "shipped": case "out_for_delivery": return "bg-blue-100 text-blue-800";
    case "processing": return "bg-yellow-100 text-yellow-800";
    case "confirmed": return "bg-purple-100 text-purple-800";
    case "cancelled": return "bg-red-100 text-red-800";
    case "refunded": return "bg-gray-100 text-gray-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

const getPaymentStatusColor = (status: string) => {
  switch (status) {
    case "paid": return "bg-green-100 text-green-800";
    case "pending": return "bg-yellow-100 text-yellow-800";
    case "failed": return "bg-red-100 text-red-800";
    case "refunded": return "bg-gray-100 text-gray-800";
    default: return "bg-gray-100 text-gray-800";
  }
};

const statusOrder = ["pending", "confirmed", "processing", "shipped", "out_for_delivery", "delivered"];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [order, setOrder] = React.useState<Order | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else {
          router.push("/account?tab=orders");
        }
      } catch (error) {
        console.error("Failed to fetch order:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [params.id, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6 py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-baby-pink border-t-transparent"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6 py-20">
        <div className="text-center">
          <h1 className="text-heading font-bold text-2xl text-navy mb-4">Order not found</h1>
          <Link href="/account?tab=orders" className="text-baby-pink hover:underline">Back to orders</Link>
        </div>
      </div>
    );
  }

  const currentStatusIndex = statusOrder.indexOf(order.orderStatus);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <Link href="/account?tab=orders" className="inline-flex items-center gap-1 text-text-muted text-sm hover:text-baby-pink transition-colors mb-8">
          <ChevronLeft size={16} /> Back to orders
        </Link>

        <div className="bg-white rounded-xl border border-navy/5 shadow-sm overflow-hidden">
          <div className="bg-navy text-white px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-heading font-bold text-2xl lg:text-3xl mb-2">Order {order.orderNumber}</h1>
                <p className="text-navy/80">Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={cn("inline-flex items-center px-4 py-2 rounded-full text-sm font-medium", getStatusColor(order.orderStatus))}>
                  {order.orderStatus.replace("_", " ")}
                </span>
                <span className={cn("inline-flex items-center px-4 py-2 rounded-full text-sm font-medium", order.paymentStatus === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800")}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Order Progress */}
          <div className="px-6 lg:px-8 py-6 border-b border-navy/5">
            <div className="flex items-center justify-between">
              {statusOrder.map((status, index) => (
                <React.Fragment key={status}>
                  <div className="flex items-center flex-1">
                    <div className={cn("flex items-center flex-1", index < statusOrder.length - 1 && "pr-4")}>
                      <div className={cn("relative h-0.5 flex-1", index <= currentStatusIndex ? "bg-baby-pink" : "bg-navy/10")} />
                      <div className={cn("absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2", index <= currentStatusIndex ? "bg-baby-pink border-baby-pink" : "bg-white border-navy/20")}>
                        {index <= currentStatusIndex && <CheckCircle size={10} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />}
                      </div>
                    </div>
                    <span className={cn("text-xs font-medium mt-2 text-center block w-full", index <= currentStatusIndex ? "text-baby-pink" : "text-text-muted")}>
                      {status.replace("_", " ")}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="px-6 lg:px-8 py-8 space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-heading font-bold text-xl text-navy mb-4 flex items-center gap-2">
                  <Package size={20} /> Items
                </h2>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={item._id || index} className="flex gap-4 p-4 bg-background rounded-lg border border-navy/5">
                      <Link href={`/product/${item.slug}`} className="flex-shrink-0">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-navy/5">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${item.slug}`} className="font-medium text-navy hover:text-baby-pink transition-colors line-clamp-2 mb-1">
                          {item.name}
                        </Link>
                        {item.variant && (
                          <p className="text-sm text-text-muted">{Object.values(item.variant.attributes).join(", ")}</p>
                        )}
                        <p className="text-sm text-text-muted">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-heading font-bold text-navy">₹{item.price.toLocaleString()}</p>
                        <p className="text-sm text-text-muted">× {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-heading font-bold text-xl text-navy mb-4 flex items-center gap-2">
                  <Truck size={20} /> Delivery Address
                </h2>
                <div className="bg-background rounded-lg p-4 border border-navy/5">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={16} className="text-baby-pink" />
                    <span className="font-medium text-navy">{order.shippingAddress.fullName}</span>
                  </div>
                  <p className="text-text-body">{order.shippingAddress.phone}</p>
                  <p className="text-text-body mt-1">
                    {order.shippingAddress.houseNumber}, {order.shippingAddress.street}, {order.shippingAddress.area}
                  </p>
                  <p className="text-text-body">
                    {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                  </p>
                  {order.shippingAddress.landmark && (
                    <p className="text-text-muted text-sm mt-1">Near: {order.shippingAddress.landmark}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-background rounded-xl p-6 border border-navy/5">
              <h2 className="text-heading font-bold text-xl text-navy mb-4 flex items-center gap-2">
                <CreditCard size={20} /> Order Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-text-body">
                  <span>Subtotal ({order.items.length} items)</span>
                  <span>₹{order.subtotal.toLocaleString()}</span>
                </div>
                {order.couponCode && (
                  <div className="flex justify-between text-text-body text-green-600">
                    <span>Coupon ({order.couponCode})</span>
                    <span>-₹{order.couponDiscount?.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-text-body">
                  <span>Shipping</span>
                  <span>{order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between text-text-body">
                  <span>Tax</span>
                  <span>₹{order.tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-navy/10 pt-3 flex justify-between">
                  <span className="text-heading font-bold text-xl text-navy">Total</span>
                  <span className="text-heading font-bold text-xl text-navy">₹{order.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-background rounded-xl p-4 border border-navy/5">
                <h3 className="font-heading font-semibold text-navy mb-3 flex items-center gap-2">
                  <CreditCard size={18} /> Payment Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-text-muted">Method</dt>
                    <dd className="text-text-body capitalize">{order.paymentMethod}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-muted">Status</dt>
                    <dd className={cn("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium", order.paymentStatus === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800")}>
                      {order.paymentStatus}
                    </dd>
                  </div>
                  {order.paymentReference && (
                    <div className="flex justify-between">
                      <dt className="text-text-muted">Transaction ID</dt>
                      <dd className="text-text-body font-mono text-xs">{order.paymentReference}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-text-muted">Payment Date</dt>
                    <dd className="text-text-body">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-background rounded-xl p-4 border border-navy/5">
                <h3 className="font-heading font-semibold text-navy mb-3 flex items-center gap-2">
                  <User size={18} /> Billing Address
                </h3>
                <address className="text-sm text-text-body not-italic">
                  <p>{order.billingAddress.fullName}</p>
                  <p>{order.billingAddress.phone}</p>
                  <p>{order.billingAddress.houseNumber}, {order.billingAddress.street}, {order.billingAddress.area}</p>
                  <p>{order.billingAddress.city}, {order.billingAddress.state} - {order.billingAddress.pincode}</p>
                </address>
              </div>
            </div>

            {order.orderStatus === "cancelled" && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-800">This order has been cancelled.</p>
              </div>
            )}

            {order.orderStatus === "delivered" && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-green-800 flex items-center gap-2">
                  <CheckCircle size={18} /> Your order has been delivered. Enjoy your purchase!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}