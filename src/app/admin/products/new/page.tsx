"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ArrowLeft, Loader2, X, Plus, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { uploadImage } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  sku: string;
  images: Array<{ url: string; publicId: string; alt?: string; isPrimary: boolean }>;
  variants: Array<{ name: string; sku: string; price: number; originalPrice: number; stock: number; attributes: Record<string, string>; images: string[] }>;
  specifications: Array<{ key: string; value: string }>;
  ageGroup: string;
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
}

const CATEGORIES = [
  "Toys & Games",
  "Baby Clothing",
  "Kids' Fashion",
  "Storybooks",
  "Learning & Education",
  "Baby Essentials",
  "Arts & Crafts",
  "Gifts & Accessories",
];

export default function NewProductPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [uploading, setUploading] = React.useState(false);

  const [formData, setFormData] = React.useState<FormData>({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    category: "",
    subcategory: "",
    brand: "",
    price: 0,
    originalPrice: 0,
    discount: 0,
    stock: 0,
    sku: "",
    images: [{ url: "", publicId: "", alt: "", isPrimary: true }],
    variants: [],
    specifications: [{ key: "", value: "" }],
    ageGroup: "",
    isFeatured: false,
    isBestseller: false,
    isNewArrival: false,
    isActive: true,
  });

  const [imagePreviews, setImagePreviews] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin/products/new");
    }
  }, [status, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "number" ? Number(value) : value }));
  };

  const handleArrayChange = (arrayName: keyof FormData, index: number, field: string, value: string | number) => {
    setFormData((prev) => {
      const newArray = [...prev[arrayName]];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  const addArrayItem = (arrayName: keyof FormData, defaultItem: any) => {
    setFormData((prev) => ({ ...prev, [arrayName]: [...prev[arrayName], defaultItem] }));
  };

  const removeArrayItem = (arrayName: keyof FormData, index: number) => {
    setFormData((prev) => {
      const newArray = [...prev[arrayName]];
      newArray.splice(index, 1);
      return { ...prev, [arrayName]: newArray };
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploads = await Promise.all(
        Array.from(files).map(async (file) => {
          const buffer = await file.arrayBuffer();
          return uploadImage(Buffer.from(buffer), "tinytales/products");
        })
      );

      const newImages = uploads.map((result, index) => ({
        url: result.url,
        publicId: result.publicId,
        alt: "",
        isPrimary: formData.images.length === 0 && index === 0,
      }));

      setFormData((prev) => ({ ...prev, images: [...prev.images, ...newImages] }));
      setImagePreviews((prev) => [...prev, ...uploads.map((r) => r.url)]);
    } catch {
      alert("Failed to upload images");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = async (index: number) => {
    const image = formData.images[index];
    if (image.publicId) {
      try {
        const { deleteImage } = await import("@/lib/cloudinary");
        await deleteImage(image.publicId);
      } catch (error) {
        console.error("Failed to delete image:", error);
      }
    }
    setFormData((prev) => {
      const newImages = prev.images.filter((_, i) => i !== index);
      return { ...prev, images: newImages };
    });
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const generateSlug = () => {
    if (formData.name && !formData.slug) {
      setFormData((prev) => ({
        ...prev,
        slug: prev.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.category || !formData.price || !formData.stock || !formData.sku) {
      setError("Please fill in all required fields");
      return;
    }

    if (formData.images.length === 0 || !formData.images[0].url) {
      setError("At least one product image is required");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create product");
        return;
      }

      router.push("/admin/products");
    } catch {
      setError("Failed to create product");
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-baby-pink border-t-transparent"></div>
      </div>
    );
  }

  if (status === "unauthenticated" || session?.user?.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-navy/5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link href="/admin/products" className="flex items-center gap-2">
              <ArrowLeft size={20} className="text-text-muted" />
              <span className="font-heading font-bold text-navy">Products</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-8">
        <div className="mb-8">
          <h1 className="text-heading font-bold text-2xl text-navy mb-2">Add New Product</h1>
          <p className="text-text-muted">Fill in the details below to add a new product to your catalog.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-navy/5 p-6 lg:p-8 shadow-sm space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-navy mb-2">Product Name *</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => { handleChange(e); generateSlug(); }}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none"
                  placeholder="Product name"
                />
              </div>

              <div>
                <label htmlFor="slug" className="block text-sm font-medium text-navy mb-2">URL Slug *</label>
                <input
                  id="slug"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none"
                  placeholder="auto-generated-from-name"
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-navy mb-2">Category *</label>
                <select id="category" name="category" value={formData.category} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none">
                  <option value="">Select Category</option>
                  {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="subcategory" className="block text-sm font-medium text-navy mb-2">Subcategory</label>
                <input id="subcategory" name="subcategory" value={formData.subcategory} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="e.g., Building Toys" />
              </div>

              <div>
                <label htmlFor="brand" className="block text-sm font-medium text-navy mb-2">Brand</label>
                <input id="brand" name="brand" value={formData.brand} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="Brand name (optional)" />
              </div>

              <div>
                <label htmlFor="sku" className="block text-sm font-medium text-navy mb-2">SKU *</label>
                <input id="sku" name="sku" value={formData.sku} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="UNIQUE-SKU-001" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-navy mb-2">Price (₹) *</label>
                  <input id="price" name="price" type="number" min="0" step="0.01" value={formData.price} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="999" />
                </div>
                <div>
                  <label htmlFor="originalPrice" className="block text-sm font-medium text-navy mb-2">Original Price (₹)</label>
                  <input id="originalPrice" name="originalPrice" type="number" min="0" step="0.01" value={formData.originalPrice} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="1299" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="discount" className="block text-sm font-medium text-navy mb-2">Discount (%)</label>
                  <input id="discount" name="discount" type="number" min="0" max="100" step="1" value={formData.discount} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="0" />
                </div>
                <div>
                  <label htmlFor="stock" className="block text-sm font-medium text-navy mb-2">Stock *</label>
                  <input id="stock" name="stock" type="number" min="0" step="1" value={formData.stock} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="50" />
                </div>
              </div>

              <div>
                <label htmlFor="ageGroup" className="block text-sm font-medium text-navy mb-2">Age Group</label>
                <input id="ageGroup" name="ageGroup" value={formData.ageGroup} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="e.g., 2-6 years" />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="shortDescription" className="block text-sm font-medium text-navy mb-2">Short Description * (max 300 chars)</label>
                <textarea id="shortDescription" name="shortDescription" value={formData.shortDescription} onChange={handleChange} required rows={3} maxLength={300} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none resize-none" placeholder="Brief description for product cards and listings" />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-navy mb-2">Full Description *</label>
                <textarea id="description" name="description" value={formData.description} onChange={handleChange} required rows={6} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none resize-none" placeholder="Detailed product description for the product page" />
              </div>

              <div>
                <h3 className="text-heading font-semibold text-navy mb-4 flex items-center gap-2">
                  <ImageIcon size={20} /> Product Images
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {formData.images.map((image, index) => (
                      image.url && (
                        <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-navy/10">
                          <img src={image.url} alt={image.alt || formData.name} className="w-full h-full object-cover" />
                          {image.isPrimary && <span className="absolute top-1 right-1 bg-baby-pink text-white text-xs px-1.5 py-0.5 rounded">Primary</span>}
                          <button type="button" onClick={() => removeImage(index)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"><X size={14} /></button>
                        </div>
                      )))}
                      {formData.images.length < 5 && (
                        <label className="aspect-square rounded-lg border-2 border-dashed border-navy/20 flex flex-col items-center justify-center cursor-pointer hover:border-baby-pink hover:bg-baby-pink/5 transition-colors">
                          <ImageIcon size={24} className="text-navy/40 mb-2" />
                          <span className="text-sm text-text-muted">Add Image</span>
                          <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                        </label>
                      )}
                    </div>
                    {uploading && <p className="text-sm text-text-muted">Uploading images...</p>}
                  </div>
              </div>

              <div>
                <h3 className="text-heading font-semibold text-navy mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-baby-pink/20 text-baby-pink flex items-center justify-center text-sm font-bold">1</span>
                  Variants (Optional)
                </h3>
                <div className="space-y-4">
                  {formData.variants.map((variant, index) => (
                    <div key={index} className="border border-navy/10 rounded-lg p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-navy">Variant #{index + 1}</h4>
                        <button type="button" onClick={() => removeArrayItem("variants", index)} className="text-red-600 hover:text-red-700 text-sm">Remove</button>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-navy mb-1">Variant Name</label>
                          <input name={`variants.${index}.name`} value={variant.name} onChange={(e) => handleArrayChange("variants", index, "name", e.target.value)} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="e.g., Size M - Blue" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy mb-1">SKU</label>
                          <input name={`variants.${index}.sku`} value={variant.sku} onChange={(e) => handleArrayChange("variants", index, "sku", e.target.value)} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="SKU-VAR-001" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-navy mb-1">Price (₹)</label>
                          <input type="number" min="0" step="0.01" name={`variants.${index}.price`} value={variant.price} onChange={(e) => handleArrayChange("variants", index, "price", Number(e.target.value))} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy mb-1">Original Price (₹)</label>
                          <input type="number" min="0" step="0.01" name={`variants.${index}.originalPrice`} value={variant.originalPrice} onChange={(e) => handleArrayChange("variants", index, "originalPrice", Number(e.target.value))} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy mb-1">Stock</label>
                          <input type="number" min="0" name={`variants.${index}.stock`} value={variant.stock} onChange={(e) => handleArrayChange("variants", index, "stock", Number(e.target.value))} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy mb-1">Attributes (JSON)</label>
                        <textarea value={JSON.stringify(variant.attributes, null, 2)} onChange={(e) => handleArrayChange("variants", index, "attributes", e.target.value)} rows={3} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none font-mono text-sm" placeholder='{"Size": "M", "Color": "Blue"}' />
                      </div>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => addArrayItem("variants", { name: "", sku: "", price: 0, originalPrice: 0, stock: 0, attributes: {}, images: [] })} className="w-full">
                    <Plus size={18} className="mr-2" /> Add Variant
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-heading font-semibold text-navy mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-baby-pink/20 text-baby-pink flex items-center justify-center text-sm font-bold">3</span>
                  Specifications
                </h3>
                <div className="space-y-3">
                  {formData.specifications.map((spec, index) => (
                    <div key={index} className="flex gap-3">
                      <input value={spec.key} onChange={(e) => handleArrayChange("specifications", index, "key", e.target.value)} placeholder="Key (e.g., Material)" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" />
                      <input value={spec.value} onChange={(e) => handleArrayChange("specifications", index, "value", e.target.value)} placeholder="Value (e.g., Organic Cotton)" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" />
                      <button type="button" onClick={() => removeArrayItem("specifications", index)} className="p-2 text-red-600 hover:text-red-700"><X size={18} /></button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" onClick={() => addArrayItem("specifications", { key: "", value: "" })} className="w-full">
                    <Plus size={18} className="mr-2" /> Add Specification
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Age Group</label>
                  <input name="ageGroup" value={formData.ageGroup} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:ring-2 focus:ring-baby-pink focus:border-transparent outline-none" placeholder="e.g., 2-6 years" />
                </div>
              </div>

              <div className="border-t border-navy/10 pt-6 space-y-4">
                <h3 className="text-heading font-semibold text-navy">Product Flags</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-navy/10 hover:bg-baby-pink/5">
                    <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} className="w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink" />
                    <span className="text-sm text-text-body">Featured</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-navy/10 hover:bg-baby-pink/5">
                    <input type="checkbox" name="isBestseller" checked={formData.isBestseller} onChange={handleChange} className="w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink" />
                    <span className="text-sm text-text-body">Bestseller</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-navy/10 hover:bg-baby-pink/5">
                    <input type="checkbox" name="isNewArrival" checked={formData.isNewArrival} onChange={handleChange} className="w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink" />
                    <span className="text-sm text-text-body">New Arrival</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-navy/10 hover:bg-baby-pink/5">
                    <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-4 h-4 text-baby-pink border-navy/20 focus:ring-baby-pink" />
                    <span className="text-sm text-text-body">Active</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

            <div className="border-t border-navy/10 pt-6 flex flex-col sm:flex-row gap-4 justify-end">
              <Link href="/admin/products">
                <Button type="button" variant="outline">Cancel</Button>
              </Link>
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Product"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
  );
}