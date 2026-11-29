"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ChevronLeft, Truck, CreditCard, Shield, CheckCircle, MapPin, Loader2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/components/ui/Toast";

interface Address {
  _id?: string;
  fullName: string;
  phone: string;
  houseNumber: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
}

interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minimumOrder: number;
  maximumDiscount?: number;
}

const STEPS = [
  { id: "address", label: "Delivery", icon: MapPin },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "review", label: "Review", icon: CheckCircle },
];

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, subtotal, itemCount, clearCart } = useCart();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = React.useState(0);
  const [addresses, setAddresses] = React.useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = React.useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = React.useState(false);
  const [couponCode, setCouponCode] = React.useState("");
  const [coupon, setCoupon] = React.useState<Coupon | null>(null);
  const [isApplyingCoupon, setIsApplyingCoupon] = React.useState(false);
  const [couponError, setCouponError] = React.useState("");
  const [shippingMethod, setShippingMethod] = React.useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = React.useState<"razorpay" | "cod">("razorpay");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [orderId, setOrderId] = React.useState<string | null>(null);
  const [razorpayOrder, setRazorpayOrder] = React.useState<{ orderId: string; amount: number; keyId: string } | null>(null);

  const [formData, setFormData] = React.useState({
    fullName: "",
    phone: "",
    houseNumber: "",
    street: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
    isDefault: false,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      fetchAddresses();
    }
  }, [session]);

  const fetchAddresses = async () => {
    try {
      const res = await fetch("/api/account/addresses");
      if (res.ok) {
        const data = await res.json();
        setAddresses(data);
        const defaultAddr = data.find((a: Address) => a.isDefault);
        if (defaultAddr) setSelectedAddressId(defaultAddr._id!);
        else if (data.length > 0) setSelectedAddressId(data[0]._id!);
      }
    } catch (error) {
      console.error("Failed to fetch addresses:", error);
    }
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const newAddress = await res.json();
        setAddresses((prev) => [...prev, newAddress]);
        setSelectedAddressId(newAddress._id);
        setShowAddressForm(false);
        setFormData({ fullName: "", phone: "", houseNumber: "", street: "", area: "", city: "", state: "", pincode: "", landmark: "", isDefault: false });
        toast("Address added successfully");
      } else {
        const data = await res.json();
        toast(data.error || "Failed to add address", "", "error");
      }
    } catch {
      toast("Failed to add address", "", "error");
    }
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setIsApplyingCoupon(true);
    setCouponError("");

    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });

      const data = await res.json();

      if (data.valid) {
        setCoupon(data.coupon);
        setCoupon(data);
        toast("Coupon applied successfully");
      } else {
        setCouponError(data.error || "Invalid coupon");
        setCoupon(null);
      }
    } catch {
      setCouponError("Failed to validate coupon");
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponCode("");
    setCouponError("");
    toast("Coupon removed");
  };

  const calculateTotals = () => {
    const shippingCharge = shippingMethod === "express" ? 99 : (subtotal >= 999 ? 0 : 50);
    const discount = coupon ? (coupon.discountType === "percentage" ? Math.round(subtotal * (coupon.discountValue / 100)) : coupon.discountValue) : 0;
    const taxableAmount = subtotal - discount;
    const tax = Math.round(taxableAmount * 0.18);
    const total = taxableAmount + shippingCharge + tax;

    if (coupon?.maximumDiscount && discount > coupon.maximumDiscount) {
      return { ...calculateTotals(), discount: coupon.maximumDiscount };
    }

    return { shippingCharge, discount, tax, total: taxableAmount + shippingCharge + tax };
  };

  const totals = calculateTotals();

  const handleNext = () => {
    if (currentStep === 0 && !selectedAddressId) {
      toast("Please select or add a delivery address", "", "error");
      return;
    }
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast("Please select a delivery address", "", "error");
      return;
    }

    setIsProcessing(true);

    try {
      const selectedAddress = addresses.find((a) => a._id === selectedAddressId);

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shippingAddress: selectedAddress,
          billingAddress: selectedAddress,
          paymentMethod,
          couponCode: coupon?.code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast(data.error || "Failed to create order", "", "error");
        return;
      }

      setOrderId(data.orderId);

      if (paymentMethod === "razorpay") {
        const paymentRes = await fetch("/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: data.orderId }),
        });

        const paymentData = await paymentRes.json();

        if (!paymentRes.ok) {
          toast(paymentData.error || "Failed to create payment order", "", "error");
          return;
        }

        setRazorpayOrder(paymentData);

        const options = {
          key: paymentData.keyId,
          amount: paymentData.amount,
          currency: paymentData.currency,
          name: "TinyTales",
          description: `Order ${data.orderNumber}`,
          order_id: paymentData.orderId,
          handler: async (response: any) => {
            await verifyPayment(response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature, data.orderId);
          },
          prefill: {
            name: session?.user?.name,
            email: session?.user?.email,
            contact: formData.phone || "",
          },
          theme: { color: "#F8C8DC" },
          modal: { ondismiss: () => setIsProcessing(false) },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        router.push(`/account/orders/${data.orderId}`);
        clearCart();
        toast("Order placed successfully!");
      }
    } catch (error) {
      console.error("Order error:", error);
      toast("Failed to place order", "", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const verifyPayment = async (paymentId: string, orderId: string, signature: string, orderIdParam: string) => {
    try {
      const response = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature,
          orderId: orderIdParam,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        clearCart();
        router.push(`/account/orders/${orderIdParam}`);
        toast("Payment successful! Order confirmed.");
      } else {
        toast(data.error || "Payment verification failed", "", "error");
      }
    } catch {
      toast("Payment verification failed", "", "error");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-baby-pink border-t-transparent"></div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6 py-20">
        <div className="text-center">
          <Truck size={64} className="mx-auto text-navy/20 mb-4" />
          <h1 className="text-heading font-bold text-2xl text-navy mb-4">Your cart is empty</h1>
          <p className="text-text-muted mb-6">Add some items to your cart before checking out.</p>
          <Link href="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <Link href="/cart" className="inline-flex items-center gap-1 text-text-muted text-sm hover:text-baby-pink transition-colors mb-8">
          <ChevronLeft size={16} /> Back to cart
        </Link>

        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-heading font-bold text-3xl text-navy mb-2">Checkout</h1>
              <p className="text-text-body text-lg">{itemCount} item{itemCount > 1 ? "s" : ""} in your cart</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-10">
            <div className="flex items-center">
              {STEPS.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className={cn("flex items-center flex-1", index < STEPS.length - 1 && "pr-4")}>
                    <div className={cn("relative h-0.5 flex-1", index <= currentStep ? "bg-baby-pink" : "bg-navy/10")} />
                    <div className={cn("relative top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 flex items-center justify-center", index <= currentStep ? "bg-baby-pink border-baby-pink" : "bg-white border-navy/20")}>
                      {index < currentStep ? <CheckCircle size={14} className="text-white" /> : <step.icon size={18} className={cn(index === currentStep ? "text-baby-pink" : "text-navy/40")} />}
                    </div>
                    <span className={cn("text-xs font-medium mt-2 text-center block w-full", index <= currentStep ? "text-baby-pink" : "text-text-muted")}>
                      {step.label}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {currentStep === 0 && (
                <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
                  <h2 className="text-heading font-bold text-xl text-navy mb-6 flex items-center gap-2">
                    <MapPin size={20} /> Delivery Address
                  </h2>

                  {addresses.length > 0 && (
                    <div className="space-y-3 mb-6">
                      {addresses.map((address) => (
                        <label key={address._id} className={cn("block p-4 border-2 rounded-lg cursor-pointer transition-colors", selectedAddressId === address._id ? "border-baby-pink bg-baby-pink/5" : "border-navy/10 hover:border-baby-pink")}>
                          <div className="flex items-start gap-4">
                            <input
                              type="radio"
                              name="address"
                              value={address._id}
                              checked={selectedAddressId === address._id}
                              onChange={() => setSelectedAddressId(address._id!)}
                              className="mt-1 w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-navy">{address.fullName}</span>
                                {address.isDefault && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-baby-pink text-navy">Default</span>}
                              </div>
                              <p className="text-text-body">{address.phone}</p>
                              <p className="text-text-body">
                                {address.houseNumber}, {address.street}, {address.area}<br />
                                {address.city}, {address.state} - {address.pincode}
                              </p>
                              {address.landmark && <p className="text-text-muted text-sm mt-1">Near: {address.landmark}</p>}
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}

                  <Button variant="outline" onClick={() => setShowAddressForm(true)} className="w-full">
                    <MapPin size={18} className="mr-2" /> Add New Address
                  </Button>

                  {showAddressForm && (
                    <div className="mt-6 p-4 bg-baby-pink/5 rounded-lg border border-baby-pink/20">
                      <h3 className="font-heading font-semibold text-navy mb-4">Add New Address</h3>
                      <form onSubmit={handleAddressSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Full Name</label>
                            <input name="fullName" value={formData.fullName} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Full Name" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Phone</label>
                            <input name="phone" type="tel" value={formData.phone} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="+91 98765 43210" />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">House/Flat No.</label>
                            <input name="houseNumber" value={formData.houseNumber} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="101, ABC Apartments" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Street</label>
                            <input name="street" value={formData.street} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Main Street" />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Area/Locality</label>
                            <input name="area" value={formData.area} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Bandra West" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">City</label>
                            <input name="city" value={formData.city} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Mumbai" />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">State</label>
                            <select name="state" value={formData.state} onChange={handleAddressChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none">
                              <option value="">Select State</option>
                              {INDIAN_STATES.map((state) => <option key={state} value={state}>{state}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Pincode</label>
                            <input name="pincode" type="text" value={formData.pincode} onChange={handleAddressChange} required maxLength={6} pattern="[0-9]{6}" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="400001" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy mb-1">Landmark (optional)</label>
                            <input name="landmark" value={formData.landmark} onChange={handleAddressChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Near ABC Mall" />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" name="isDefault" id="isDefault" checked={formData.isDefault} onChange={(e) => setFormData(prev => ({ ...prev, isDefault: e.target.checked }))} className="w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink" />
                          <label htmlFor="isDefault" className="text-sm text-text-body">Set as default address</label>
                        </div>
                        <div className="flex gap-3">
                          <Button type="submit" className="flex-1">Save Address</Button>
                          <Button type="button" variant="outline" onClick={() => setShowAddressForm(false)}>Cancel</Button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 1 && (
                <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
                  <h2 className="text-heading font-bold text-xl text-navy mb-6 flex items-center gap-2">
                    <Truck size={20} /> Shipping Method
                  </h2>
                  <div className="space-y-4">
                    <label className={cn("block p-4 border-2 rounded-lg cursor-pointer transition-colors", shippingMethod === "standard" ? "border-baby-pink bg-baby-pink/5" : "border-navy/10 hover:border-baby-pink")}>
                      <input type="radio" name="shipping" value="standard" checked={shippingMethod === "standard"} onChange={() => setShippingMethod("standard")} className="sr-only" />
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", shippingMethod === "standard" ? "bg-baby-pink" : "bg-navy/10")}>
                            <Truck size={20} className={cn(shippingMethod === "standard" ? "text-white" : "text-baby-pink")} />
                          </div>
                          <div>
                            <p className="font-medium text-navy">Standard Shipping</p>
                            <p className="text-sm text-text-muted">Delivered in 5-7 business days</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-heading font-bold text-navy">{subtotal >= 999 ? "FREE" : "₹50"}</p>
                          <p className="text-sm text-text-muted">On orders above ₹999</p>
                        </div>
                      </div>
                    </label>

                    <label className={cn("block p-4 border-2 rounded-lg cursor-pointer transition-colors", shippingMethod === "express" ? "border-baby-pink bg-baby-pink/5" : "border-navy/10 hover:border-baby-pink")}>
                      <input type="radio" name="shipping" value="express" checked={shippingMethod === "express"} onChange={() => setShippingMethod("express")} className="sr-only" />
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", shippingMethod === "express" ? "bg-baby-pink" : "bg-navy/10")}>
                            <Truck size={20} className={cn(shippingMethod === "express" ? "text-white" : "text-baby-pink")} />
                          </div>
                          <div>
                            <p className="font-medium text-navy">Express Shipping</p>
                            <p className="text-sm text-text-muted">Delivered in 2-3 business days</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-heading font-bold text-navy">₹99</p>
                          <p className="text-sm text-text-muted">Fast delivery</p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
                  <h2 className="text-heading font-bold text-xl text-navy mb-6 flex items-center gap-2">
                    <CreditCard size={20} /> Payment Method
                  </h2>
                  <div className="space-y-4">
                    <label className={cn("block p-4 border-2 rounded-lg cursor-pointer transition-colors", paymentMethod === "razorpay" ? "border-baby-pink bg-baby-pink/5" : "border-navy/10 hover:border-baby-pink")}>
                      <input type="radio" name="payment" value="razorpay" checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")} className="sr-only" />
                      <div className="flex items-center gap-4 p-4">
                        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", paymentMethod === "razorpay" ? "bg-baby-pink" : "bg-navy/10")}>
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M20.583 8.327a4.99 4.99 0 0 1 0 7.306l-13 13a4.99 4.99 0 0 1-7.056 0l-13-13a4.99 4.99 0 0 1 0-7.306l13-13a4.99 4.99 0 0 1 7.056 0l13 13z" /><path d="M12 10.586l2.75-2.75a1 1 0 0 1 1.414 0l2.5 2.5a1 1 0 0 1 0 1.414l-2.5 2.5a1 1 0 0 1-1.414 0l-2.5-2.5a1 1 0 0 1 0-1.414L12 10.586z"/></svg>
                        </div>
                        <div>
                          <p className="font-medium text-navy">Razorpay (Online)</p>
                          <p className="text-sm text-text-muted">Pay with UPI, Card, Net Banking, Wallet</p>
                        </div>
                      </div>
                    </label>

                    <label className={cn("block p-4 border-2 rounded-lg cursor-pointer transition-colors", paymentMethod === "cod" ? "border-baby-pink bg-baby-pink/5" : "border-navy/10 hover:border-baby-pink")}>
                      <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="sr-only" />
                      <div className="flex items-center gap-4 p-4">
                        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", paymentMethod === "cod" ? "bg-baby-pink" : "bg-navy/10")}>
                          <CreditCard size={24} className={cn(paymentMethod === "cod" ? "text-white" : "text-baby-pink")} />
                        </div>
                        <div>
                          <p className="font-medium text-navy">Cash on Delivery</p>
                          <p className="text-sm text-text-muted">Pay when your order arrives</p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm">
                  <h2 className="text-heading font-bold text-xl text-navy mb-6 flex items-center gap-2">
                    <CheckCircle size={20} /> Review Order
                  </h2>

                  <div className="space-y-6">
                    <div className="bg-background rounded-lg p-4 border border-navy/5">
                      <h3 className="font-heading font-semibold text-navy mb-3 flex items-center gap-2">
                        <MapPin size={18} /> Delivery Address
                      </h3>
                      <address className="text-text-body not-italic">
                        {(() => {
                          const addr = addresses.find(a => a._id === selectedAddressId);
                          if (!addr) return "No address selected";
                          return (
                            <>
                              <p>{addr.fullName}</p>
                              <p>{addr.phone}</p>
                              <p>{addr.houseNumber}, {addr.street}, {addr.area}</p>
                              <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                            </>
                          );
                        })()}
                      </address>
                      <Link href="#" onClick={(e) => { e.preventDefault(); setCurrentStep(0); }} className="text-sm text-baby-pink hover:underline mt-2 inline-block">Change</Link>
                    </div>

                    <div className="bg-background rounded-lg p-4 border border-navy/5">
                      <h3 className="font-heading font-semibold text-navy mb-3 flex items-center gap-2">
                        <Truck size={18} /> Shipping
                      </h3>
                      <div className="flex justify-between">
                        <span className="text-text-body">{shippingMethod === "standard" ? "Standard Shipping" : "Express Shipping"}</span>
                        <span className="font-medium text-navy">{subtotal >= 999 && shippingMethod === "standard" ? "FREE" : shippingMethod === "express" ? "₹99" : "₹50"}</span>
                      </div>
                    </div>

                    <div className="bg-background rounded-lg p-4 border border-navy/5">
                      <h3 className="font-heading font-semibold text-navy mb-3 flex items-center gap-2">
                        <CreditCard size={18} /> Payment Method
                      </h3>
                      <div className="flex items-center gap-3">
                        {paymentMethod === "razorpay" ? (
                          <>
                            <svg className="w-8 h-8 text-baby-pink" fill="currentColor" viewBox="0 0 24 24"><path d="M20.583 8.327a4.99 4.99 0 0 1 0 7.306l-13 13a4.99 4.99 0 0 1-7.056 0l-13-13a4.99 4.99 0 0 1 0-7.306l13-13a4.99 4.99 0 0 1 7.056 0l13 13z" /><path d="M12 10.586l2.75-2.75a1 1 0 0 1 1.414 0l2.5 2.5a1 1 0 0 1 0 1.414l-2.5 2.5a1 1 0 0 1-1.414 0l-2.5-2.5a1 1 0 0 1 0-1.414L12 10.586z"/></svg>
                            <span>Razorpay (Online)</span>
                          </>
                        ) : (
                          <>
                            <CreditCard size={24} className="text-baby-pink" />
                            <span>Cash on Delivery</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="bg-background rounded-lg p-4 border border-navy/5">
                      <h3 className="font-heading font-semibold text-navy mb-3">Order Items</h3>
                      <div className="space-y-3">
                        {items.map((item, index) => (
                          <div key={index} className="flex gap-3 p-3 bg-white rounded-lg border border-navy/5">
                            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-navy text-sm">{item.product.name}</p>
                              <p className="text-sm text-text-muted">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-medium text-navy">₹{item.product.price.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-navy text-white rounded-xl p-6">
                      <h3 className="text-heading font-bold text-xl mb-4">Order Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Subtotal ({itemCount} items)</span>
                          <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        {coupon && (
                          <div className="flex justify-between text-green-300">
                            <span>Coupon ({coupon.code})</span>
                            <span>-₹{totals.discount.toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{totals.shippingCharge === 0 ? "FREE" : `₹${totals.shippingCharge.toLocaleString()}`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax (18%)</span>
                          <span>₹{totals.tax.toLocaleString()}</span>
                        </div>
                        <div className="border-t border-white/20 pt-3 flex justify-between text-xl font-bold">
                          <span>Total</span>
                          <span>₹{totals.total.toLocaleString()}</span>
                        </div>
                      </div>

                      <Button
                        onClick={handlePlaceOrder}
                        disabled={isProcessing || !selectedAddressId}
                        className="w-full mt-6"
                        size="lg"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Processing...
                          </>
                        ) : paymentMethod === "razorpay" ? (
                          `Pay ₹${totals.total.toLocaleString()}`
                        ) : (
                          `Place Order (₹${totals.total.toLocaleString()})`
                        )}
                      </Button>

                      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-navy/60">
                        <Shield size={16} /> Secure checkout • Easy returns • COD available
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm sticky top-24">
                  <h2 className="text-heading font-bold text-xl text-navy mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6">
                    {items.map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-navy text-sm line-clamp-1">{item.product.name}</p>
                          <p className="text-sm text-text-muted">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-medium text-navy">₹{item.product.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-navy/10 pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Subtotal</span>
                      <span className="text-text-body">₹{subtotal.toLocaleString()}</span>
                    </div>
                    {coupon && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Coupon ({coupon.code})</span>
                        <span>-₹{totals.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Shipping</span>
                      <span className="text-text-body">{totals.shippingCharge === 0 ? "FREE" : `₹${totals.shippingCharge.toLocaleString()}`}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Tax (18%)</span>
                      <span className="text-text-body">₹{totals.tax.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-navy/10 pt-3 flex justify-between text-lg font-bold">
                      <span className="text-navy">Total</span>
                      <span className="text-navy">₹{totals.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {coupon && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle size={16} className="text-green-600" />
                          <span className="text-sm font-medium text-green-800">Coupon applied</span>
                        </div>
                        <button onClick={removeCoupon} className="text-sm text-green-600 hover:underline">Remove</button>
                      </div>
                    </div>
                  )}

                  {!coupon && (
                    <div className="mt-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Enter coupon code"
                          className="flex-1 px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none"
                        />
                        <Button onClick={applyCoupon} disabled={isApplyingCoupon} size="sm">
                          {isApplyingCoupon ? "Applying..." : "Apply"}
                        </Button>
                      </div>
                      {couponError && <p className="mt-2 text-sm text-red-600">{couponError}</p>}
                    </div>
                  )}

                  <div className="mt-6 p-4 bg-background rounded-lg border border-navy/5">
                    <div className="flex items-center gap-2 text-sm text-text-muted mb-2">
                      <Shield size={16} /> Secure & encrypted checkout
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Truck size={16} /> Free shipping on orders above ₹999
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted mt-1">
                      <CreditCard size={16} /> COD available
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}