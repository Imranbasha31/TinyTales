"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Package, Users, DollarSign, TrendingUp, AlertTriangle, ShoppingBag, Plus, Search, MoreVertical, ChevronRight, Download, Edit, Trash2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  pendingOrders: number;
  lowStockProducts: number;
  recentOrders: Array<{
    _id: string;
    orderNumber: string;
    createdAt: string;
    orderStatus: string;
    paymentStatus: string;
    totalAmount: number;
    userId: { name: string; email: string };
  }>;
  topProducts: Array<{
    _id: string;
    name: string;
    totalSold: number;
    revenue: number;
  }>;
  revenueByMonth: Array<{ _id: string; revenue: number }>;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [stats, setStats] = React.useState<AdminStats | null>(null);
  const [products, setProducts] = React.useState<Product[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"dashboard" | "products" | "orders" | "customers" | "inventory">("dashboard");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [productPage, setProductPage] = React.useState(1);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin");
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (session?.user?.role === "admin") {
      fetchStats();
      if (activeTab === "products") fetchProducts();
    }
  }, [session, activeTab, productPage]);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`/api/admin/products?page=${productPage}&limit=10&search=${searchQuery}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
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

  if (status === "unauthenticated" || !session?.user || session.user.role !== "admin") {
    return null;
  }

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "inventory", label: "Inventory", icon: AlertTriangle },
  ];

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

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString()}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-navy/5 sticky top-0 z-40">
        <div className="max-w-full mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-4">
              <Link href="/admin" className="flex items-center gap-2">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-baby-pink">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22l-6.18-6L4.82 22l-6-10.87L9.06 8.26 12 2z" />
                  <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                </svg>
                <span className="font-heading font-bold text-navy text-lg">TinyTales Admin</span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none text-sm"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:block text-sm text-text-muted">
                  {session?.user?.name}
                </span>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-text-body hover:bg-soft-pink hover:text-navy transition-colors"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

        <div className="max-w-full mx-auto px-6 lg:px-12 py-8">
          {/* Tabs */}
          <div className="mb-8">
            <nav className="flex gap-2 overflow-x-auto pb-2" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => { setActiveTab(tab.id); if (tab.id === "products") { setProductPage(1); setSearchQuery(""); } }}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                    activeTab === tab.id
                      ? "bg-baby-pink text-navy shadow-sm"
                      : "text-text-body hover:bg-soft-pink hover:text-navy"
                  )}
                >
                  <tab.icon size={18} className={activeTab === tab.id ? "text-navy" : "text-text-muted"} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {activeTab === "dashboard" && stats && (
            <DashboardContent stats={stats} />
          )}

          {activeTab === "products" && (
            <ProductsContent
              products={products}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              productPage={productPage}
              setProductPage={setProductPage}
            />
          )}

          {activeTab === "orders" && (
            <OrdersContent />
          )}

          {activeTab === "customers" && (
            <CustomersContent />
          )}

          {activeTab === "inventory" && (
            <InventoryContent />
          )}
        </div>
      </div>
  );
}

function StatCard({ title, value, icon: Icon, color, trend }: { title: string; value: string | number; icon: React.ReactElement; color: string; trend?: string }) {
  return (
    <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-muted mb-1">{title}</p>
          <p className="text-heading font-bold text-2xl text-navy">{value}</p>
          {trend && <span className="text-xs text-green-600 font-medium">{trend}</span>}
        </div>
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", color)}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function DashboardContent({ stats }: { stats: AdminStats }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-heading font-bold text-3xl text-navy mb-2">Dashboard</h1>
        <p className="text-text-body text-lg">Welcome back! Here's what's happening with your store.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-10">
        <StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue)} icon={<DollarSign size={24} />} color="bg-baby-pink/20 text-baby-pink" />
        <StatCard title="Total Orders" value={stats.totalOrders} icon={<ShoppingBag size={24} />} color="bg-sky-blue/20 text-sky-blue" />
        <StatCard title="Total Customers" value={stats.totalCustomers} icon={<Users size={24} />} color="bg-purple-100 text-purple-600" />
        <StatCard title="Total Products" value={stats.totalProducts} icon={<Package size={24} />} color="bg-emerald-100 text-emerald-600" />
        <StatCard title="Pending Orders" value={stats.pendingOrders} icon={<AlertTriangle size={24} />} color="bg-yellow-100 text-yellow-600" trend={stats.pendingOrders > 0 ? "Needs attention" : undefined} />
        <StatCard title="Low Stock Items" value={stats.lowStockProducts} icon={<AlertTriangle size={24} />} color="bg-red-100 text-red-600" trend={stats.lowStockProducts > 0 ? "Restock needed" : undefined} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
          <h2 className="text-heading font-bold text-xl text-navy mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {stats.recentOrders.length === 0 ? (
              <p className="text-center text-text-muted py-8">No recent orders</p>
            ) : (
              stats.recentOrders.slice(0, 5).map((order) => (
                <div key={order._id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-navy/5">
                  <div>
                    <p className="font-medium text-navy">{order.orderNumber}</p>
                    <p className="text-sm text-text-muted">{order.userId.name} • {formatCurrency(order.totalAmount)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.orderStatus === "delivered" ? "bg-green-100 text-green-800" : order.orderStatus === "pending" ? "bg-yellow-100 text-yellow-800" : "bg-blue-100 text-blue-800"}`}>
                      {order.orderStatus.replace("_", " ")}
                    </span>
                    <Link href={`/admin/orders/${order._id}`} className="text-sm text-baby-pink hover:underline">View</Link>
                  </div>
                </div>
              )))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm">
            <h2 className="text-heading font-bold text-xl text-navy mb-6">Top Selling Products</h2>
            <div className="space-y-4">
              {stats.topProducts.length === 0 ? (
                <p className="text-center text-text-muted py-8">No sales data yet</p>
              ) : (
                stats.topProducts.map((product, index) => (
                  <div key={product._id} className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-baby-pink/20 text-baby-pink flex items-center justify-center font-bold">{index + 1}</span>
                      <div>
                        <p className="font-medium text-navy">{product.name}</p>
                        <p className="text-sm text-text-muted">{product.totalSold} sold • {formatCurrency(product.revenue)}</p>
                      </div>
                    </div>
                  </div>
                )))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-heading font-bold text-xl text-navy mb-6">Revenue Overview (Last 6 Months)</h2>
          <div className="bg-white rounded-xl border border-navy/5 p-6 shadow-sm h-80">
            <RevenueChart data={stats.revenueByMonth} />
          </div>
        </div>
      </div>
    );
  }

function RevenueChart({ data }: { data: Array<{ _id: string; revenue: number }> }) {
  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-text-muted">No revenue data available</div>;
  }

  const maxRevenue = Math.max(...data.map(d => d.revenue));
  const minRevenue = Math.min(...data.map(d => d.revenue));
  const range = maxRevenue - minRevenue || 1;

  return (
    <div className="h-full flex items-end justify-between gap-2 px-2">
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center">
          <div
            className="w-full bg-baby-pink rounded-t transition-all duration-300 hover:bg-baby-pink/80"
            style={{ height: `${((item.revenue - minRevenue) / (maxRevenue - minRevenue || 1)) * 100}%`, minHeight: "4px" }}
          />
          <span className="text-xs text-text-muted mt-2">{item._id}</span>
          <span className="text-xs text-text-muted font-medium">{formatCurrency(item.revenue)}</span>
        </div>
      ))}
    </div>
  );
}

function ProductsContent({ products, searchQuery, setSearchQuery, productPage, setProductPage }: { products: Product[]; searchQuery: string; setSearchQuery: (q: string) => void; productPage: number; setProductPage: (p: number) => void }) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-heading font-bold text-2xl text-navy">Products</h1>
          <p className="text-text-muted">Manage your product catalog</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products/new">
            <Button>
              <Plus size={18} className="mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-navy/5 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-navy/5 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-navy/10 bg-background focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-navy/10">
                <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Product</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Category</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Price</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Stock</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-navy/60">Status</th>
                <th className="text-right py-4 px-6 text-sm font-medium text-navy/60">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-text-muted">No products found</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product._id} className="border-b border-navy/5 hover:bg-navy/5 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img src={product.images?.[0]?.url || "/placeholder.svg"} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-navy">{product.name}</p>
                          <p className="text-xs text-text-muted">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-text-body">{product.category}</td>
                    <td className="py-4 px-6 text-sm font-medium text-navy">₹{product.price.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <span className={product.stock === 0 ? "text-red-600 font-medium" : product.stock < 10 ? "text-yellow-600 font-medium" : "text-green-600 font-medium"}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${product.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}>
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product._id}/edit`} className="p-2 text-text-muted hover:text-baby-pink transition-colors" title="Edit">
                          <Edit size={16} />
                        </Link>
                        <button className="p-2 text-text-muted hover:text-red-600 transition-colors" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )))}
            </tbody>
          </table>
        </div>

        {products.length > 0 && (
          <div className="p-4 border-t border-navy/5 flex items-center justify-between">
            <p className="text-sm text-text-muted">Showing {products.length} products</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={productPage === 1} onClick={() => setProductPage(p => p - 1)}>Previous</Button>
              <span className="px-4 py-1 text-sm font-medium text-navy">{productPage}</span>
              <Button variant="outline" size="sm" onClick={() => setProductPage(p => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function OrdersContent() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-heading font-bold text-2xl text-navy">Orders</h1>
        <p className="text-text-muted">Manage customer orders</p>
      </div>
      <div className="bg-white rounded-xl border border-navy/5 shadow-sm">
        <div className="p-6 border-b border-navy/5">
          <p className="text-text-muted">Orders management coming soon...</p>
        </div>
      </div>
    </div>
  );
}

function CustomersContent() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-heading font-bold text-2xl text-navy">Customers</h1>
        <p className="text-text-muted">Manage customer accounts</p>
      </div>
      <div className="bg-white rounded-xl border border-navy/5 shadow-sm">
        <div className="p-6 border-b border-navy/5">
          <p className="text-text-muted">Customer management coming soon...</p>
        </div>
      </div>
    </div>
  );
}

function InventoryContent() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-heading font-bold text-2xl text-navy">Inventory</h1>
        <p className="text-text-muted">Monitor stock levels</p>
      </div>
      <div className="bg-white rounded-xl border border-navy/5 shadow-sm">
        <div className="p-6 border-b border-navy/5">
          <p className="text-text-muted">Inventory management coming soon...</p>
        </div>
      </div>
    </div>
  );
}