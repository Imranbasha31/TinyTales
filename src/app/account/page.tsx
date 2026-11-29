"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Package, Heart, Settings, LogOut, User, Bell, ChevronRight, Plus, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface Order {
  _id: string;
  orderNumber: string;
  createdAt: string;
  orderStatus: string;
  paymentStatus: string;
  totalAmount: number;
  items: Array<{ name: string; quantity: number }>;
}

interface Address {
  _id: string;
  fullName: string;
  phone: string;
  houseNumber: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<"dashboard" | "orders" | "addresses" | "profile">("dashboard");
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [addresses, setAddresses] = React.useState<Address[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      fetchData();
    }
  }, [session]);

  const fetchData = async () => {
    try {
      const [ordersRes, addressesRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/account/addresses"),
      ]);

      if (ordersRes.ok) {
        const data = await ordersRes.json();
        setOrders(data);
      }
      if (addressesRes.ok) {
        const data = await addressesRes.json();
        setAddresses(data);
      }
    } catch (error) {
      console.error("Failed to fetch account data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-baby-pink border-t-transparent"></div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: Package },
    { id: "addresses", label: "Addresses", icon: Heart },
    { id: "profile", label: "Profile", icon: Settings },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "shipped":
      case "out_for_delivery":
        return "bg-blue-100 text-blue-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-purple-100 text-purple-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "refunded":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "refunded":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm sticky top-24">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-navy/10">
                <div className="w-12 h-12 rounded-full bg-baby-pink/20 flex items-center justify-center">
                  <span className="text-baby-pink font-heading font-bold text-xl">
                    {session?.user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy">{session?.user?.name}</p>
                  <p className="text-sm text-text-muted">{session?.user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                      activeTab === tab.id
                        ? "bg-baby-pink text-navy"
                        : "text-text-body hover:bg-soft-pink hover:text-navy"
                    )}
                  >
                    <tab.icon size={20} className={cn(activeTab === tab.id ? "text-navy" : "text-text-muted")} />
                    {tab.label}
                  </button>
                ))}
                {session?.user?.role === "admin" && (
                  <Link
                    href="/admin"
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-navy bg-soft-pink/60 hover:bg-baby-pink/40 transition-colors"
                  >
                    <Shield size={20} className="text-navy" />
                    Admin Dashboard
                  </Link>
                )}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 mt-4 rounded-lg text-sm font-medium text-text-body hover:bg-soft-pink hover:text-navy transition-colors"
              >
                <LogOut size={20} className="text-text-muted" />
                Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === "dashboard" && (
            <div>
              <div className="mb-8">
                <h1 className="text-heading font-bold text-3xl text-navy mb-2">
                  Welcome back, {session?.user?.name?.split(" ")[0]}!
                </h1>
                <p className="text-text-body text-lg">Here's what's happening with your account.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard
                  title="Total Orders"
                  value={orders.length}
                  icon={<Package size={24} />}
                  color="bg-baby-pink/20 text-baby-pink"
                />
                <StatCard
                  title="Total Spent"
                  value={`₹${orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}`}
                  icon={<Heart size={24} />}
                  color="bg-sky-blue/20 text-sky-blue"
                />
                <StatCard
                  title="Active Orders"
                  value={orders.filter(o => ['confirmed', 'processing', 'shipped', 'out_for_delivery'].includes(o.orderStatus)).length}
                  icon={<Package size={24} />}
                  color="bg-purple-100 text-purple-600"
                />
                <StatCard
                  title="Wishlist Items"
                  value="0"
                  icon={<Heart size={24} />}
                  color="bg-baby-pink/20 text-baby-pink"
                />
              </div>

              <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-heading font-bold text-xl text-navy">Recent Orders</h2>
                  <Link href="/account?tab=orders" className="text-sm text-baby-pink hover:underline font-medium">
                    View all
                  </Link>
                </div>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package size={48} className="mx-auto text-navy/20 mb-4" />
                    <h3 className="text-heading font-semibold text-navy mb-2">No orders yet</h3>
                    <p className="text-text-muted mb-6">Start shopping to see your orders here.</p>
                    <Link href="/shop">
                      <Button size="sm">Start Shopping</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-navy/10">
                          <th className="text-left py-3 px-4 text-sm font-medium text-navy/60">Order</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-navy/60">Date</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-navy/60">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-navy/60">Payment</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-navy/60">Total</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-navy/60">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order._id} className="border-b border-navy/5 hover:bg-navy/5 transition-colors">
                            <td className="py-4 px-4">
                              <span className="font-medium text-navy">{order.orderNumber}</span>
                              <p className="text-xs text-text-muted">{order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
                            </td>
                            <td className="py-4 px-4 text-sm text-text-body">
                              {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                            </td>
                            <td className="py-4 px-4">
                              <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getStatusColor(order.orderStatus))}>
                                {order.orderStatus.replace("_", " ")}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", getPaymentStatusColor(order.paymentStatus))}>
                                {order.paymentStatus}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-medium text-navy">
                              ₹{order.totalAmount.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Link href={`/account/orders/${order._id}`} className="text-sm text-baby-pink hover:underline font-medium">
                                View
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div>
              <div className="mb-8">
                <h1 className="text-heading font-bold text-3xl text-navy mb-2">Order History</h1>
                <p className="text-text-body text-lg">Track and manage your orders.</p>
              </div>

              <div className="bg-white rounded-xl border border-navy/5 shadow-sm overflow-hidden">
                {orders.length === 0 ? (
                  <div className="text-center py-16">
                    <Package size={48} className="mx-auto text-navy/20 mb-4" />
                    <h3 className="text-heading font-semibold text-navy mb-2">No orders yet</h3>
                    <p className="text-text-muted mb-6">Start shopping to see your orders here.</p>
                    <Link href="/shop">
                      <Button>Start Shopping</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-navy/10">
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Order</th>
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Date</th>
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Items</th>
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Status</th>
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Payment</th>
                          <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Total</th>
                          <th className="text-right py-4 px-6 text-sm font-medium text-navy/60">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order._id} className="border-b border-navy/5 hover:bg-navy/5 transition-colors">
                            <td className="py-4 px-6">
                              <span className="font-medium text-navy">{order.orderNumber}</span>
                              <p className="text-xs text-text-muted">{order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
                            </td>
                            <td className="py-4 px-6 text-sm text-text-body">
                              {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                            </td>
                            <td className="py-4 px-6">
                              <span className="text-sm text-text-muted">
                                {order.items.map(i => i.name).join(", ")}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-medium", getStatusColor(order.orderStatus))}>
                                {order.orderStatus.replace("_", " ")}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <span className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-medium", getPaymentStatusColor(order.paymentStatus))}>
                                {order.paymentStatus}
                              </span>
                            </td>
                            <td className="py-4 px-6 font-medium text-navy">
                              ₹{order.totalAmount.toLocaleString()}
                            </td>
                            <td className="py-4 px-6 text-right">
                              <Link href={`/account/orders/${order._id}`} className="text-sm text-baby-pink hover:underline font-medium">
                                View Details
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-heading font-bold text-3xl text-navy mb-2">Addresses</h1>
                  <p className="text-text-body text-lg">Manage your delivery addresses.</p>
                </div>
                <Button>
                  <Plus size={18} className="mr-2" />
                  Add Address
                </Button>
              </div>

              <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
                {addresses.length === 0 ? (
                  <div className="text-center py-16">
                    <Heart size={48} className="mx-auto text-navy/20 mb-4" />
                    <h3 className="text-heading font-semibold text-navy mb-2">No addresses saved</h3>
                    <p className="text-text-muted mb-6">Add an address to speed up checkout.</p>
                    <Button>Add Address</Button>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {addresses.map((address) => (
                      <div key={address._id} className="border border-navy/10 rounded-lg p-5">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-heading font-semibold text-navy">{address.fullName}</span>
                              {address.isDefault && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-baby-pink text-navy">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-text-body">{address.phone}</p>
                            <p className="text-text-body mt-1">
                              {address.houseNumber}, {address.street}, {address.area}<br />
                              {address.city}, {address.state} - {address.pincode}
                              {address.landmark && <span className="text-text-muted">, {address.landmark}</span>}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">Remove</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div>
              <div className="mb-8">
                <h1 className="text-heading font-bold text-3xl text-navy mb-2">Profile Settings</h1>
                <p className="text-text-body text-lg">Manage your account settings and preferences.</p>
              </div>

              <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm max-w-2xl">
                <h2 className="text-heading font-bold text-xl text-navy mb-6">Account Information</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">Full Name</label>
                      <input type="text" defaultValue={session?.user?.name} className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">Email</label>
                      <input type="email" defaultValue={session?.user?.email} className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" disabled />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-navy mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" placeholder="+91 98765 43210" />
                  </div>
                  <div className="pt-4 border-t border-navy/10">
                    <Button>Save Changes</Button>
                  </div>
                </form>

                <div className="mt-10 pt-6 border-t border-navy/10">
                  <h3 className="text-heading font-semibold text-lg text-navy mb-4">Change Password</h3>
                  <form className="space-y-4 max-w-md">
                    <div>
                      <label htmlFor="currentPassword" className="block text-sm font-medium text-navy mb-2">Current Password</label>
                      <input type="password" id="currentPassword" className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="newPassword" className="block text-sm font-medium text-navy mb-2">New Password</label>
                      <input type="password" id="newPassword" className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" minLength={8} />
                    </div>
                    <div>
                      <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-navy mb-2">Confirm New Password</label>
                      <input type="password" id="confirmNewPassword" className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none transition-colors" />
                    </div>
                    <Button>Update Password</Button>
                  </form>
                </div>

                <div className="mt-10 pt-6 border-t border-navy/10">
                  <h3 className="text-heading font-semibold text-lg text-navy mb-4">Danger Zone</h3>
                  <p className="text-text-muted mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                  <Button variant="ghost" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string; value: string | number; icon: React.ReactElement; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-muted mb-1">{title}</p>
          <p className="text-heading font-bold text-2xl text-navy">{value}</p>
        </div>
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", color)}>
          {Icon}
        </div>
      </div>
    </div>
  );
}