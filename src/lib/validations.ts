import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address').toLowerCase(),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian phone number').optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  confirmPassword: z.string(),
  token: z.string().min(1, 'Token is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian phone number'),
  houseNumber: z.string().min(1, 'House number is required').max(100),
  street: z.string().min(1, 'Street is required').max(200),
  area: z.string().min(1, 'Area is required').max(100),
  city: z.string().min(1, 'City is required').max(100),
  state: z.string().min(1, 'State is required').max(100),
  pincode: z.string().regex(/^\d{6}$/, 'Invalid pincode'),
  landmark: z.string().max(200).optional(),
  isDefault: z.boolean().optional(),
});

export const productCreateSchema = z.object({
  name: z.string().min(2).max(200),
  slug: z.string().min(2).max(200).regex(/^[a-z0-9-]+$/),
  description: z.string().min(10).max(5000),
  shortDescription: z.string().min(10).max(300),
  category: z.string().min(1),
  subcategory: z.string().optional(),
  brand: z.string().max(100).optional(),
  price: z.number().positive(),
  originalPrice: z.number().positive().optional(),
  discount: z.number().min(0).max(100).default(0),
  stock: z.number().int().nonnegative(),
  sku: z.string().min(2).max(100),
  images: z.array(z.object({
    url: z.string().url(),
    publicId: z.string().optional(),
    alt: z.string().optional(),
    isPrimary: z.boolean().default(false),
  })).min(1),
  variants: z.array(z.object({
    name: z.string(),
    sku: z.string(),
    price: z.number().positive(),
    originalPrice: z.number().positive().optional(),
    stock: z.number().int().nonnegative(),
    attributes: z.record(z.string()),
    images: z.array(z.string().url()).optional(),
  })).optional(),
  specifications: z.array(z.object({
    key: z.string(),
    value: z.string(),
  })).optional(),
  ageGroup: z.string().optional(),
  isFeatured: z.boolean().default(false),
  isBestseller: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export const productUpdateSchema = productCreateSchema.partial();

export const categoryCreateSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
  description: z.string().max(500).optional(),
  image: z.object({
    url: z.string().url(),
    publicId: z.string().optional(),
  }).optional(),
  parentCategory: z.string().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const categoryUpdateSchema = categoryCreateSchema.partial();

export const couponCreateSchema = z.object({
  code: z.string().min(3).max(50).toUpperCase(),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().positive(),
  minimumOrder: z.number().nonnegative().default(0),
  maximumDiscount: z.number().positive().optional(),
  usageLimit: z.number().int().positive().default(1),
  expiryDate: z.string().datetime(),
  isActive: z.boolean().default(true),
  applicableCategories: z.array(z.string()).optional(),
  applicableProducts: z.array(z.string()).optional(),
});

export const couponUpdateSchema = couponCreateSchema.partial();

export const reviewCreateSchema = z.object({
  productId: z.string().min(1),
  orderId: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  title: z.string().max(100).optional(),
  comment: z.string().min(10).max(2000),
});

export const orderCreateSchema = z.object({
  shippingAddress: z.object({
    fullName: z.string().min(2).max(100),
    phone: z.string().regex(/^[6-9]\d{9}$/),
    houseNumber: z.string().min(1).max(100),
    street: z.string().min(1).max(200),
    area: z.string().min(1).max(100),
    city: z.string().min(1).max(100),
    state: z.string().min(1).max(100),
    pincode: z.string().regex(/^\d{6}$/),
    landmark: z.string().max(200).optional(),
  }),
  billingAddress: z.object({
    fullName: z.string().min(2).max(100),
    phone: z.string().regex(/^[6-9]\d{9}$/),
    houseNumber: z.string().min(1).max(100),
    street: z.string().min(1).max(200),
    area: z.string().min(1).max(100),
    city: z.string().min(1).max(100),
    state: z.string().min(1).max(100),
    pincode: z.string().regex(/^\d{6}$/),
    landmark: z.string().max(200).optional(),
  }),
  paymentMethod: z.enum(['razorpay', 'cod']),
  couponCode: z.string().optional(),
});

export const orderStatusUpdateSchema = z.object({
  orderStatus: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'refunded']),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded', 'partially_refunded']).optional(),
});

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().default(1),
  variant: z.object({
    name: z.string(),
    attributes: z.record(z.string()),
  }).optional(),
});

export const wishlistItemSchema = z.object({
  productId: z.string().min(1),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
  sort: z.string().optional(),
  search: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  ageGroup: z.string().optional(),
  brand: z.string().optional(),
  inStock: z.coerce.boolean().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
export type CategoryCreateInput = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdateInput = z.infer<typeof categoryUpdateSchema>;
export type CouponCreateInput = z.infer<typeof couponCreateSchema>;
export type CouponUpdateInput = z.infer<typeof couponUpdateSchema>;
export type ReviewCreateInput = z.infer<typeof reviewCreateSchema>;
export type OrderCreateInput = z.infer<typeof orderCreateSchema>;
export type OrderStatusUpdateInput = z.infer<typeof orderStatusUpdateSchema>;
export type CartItemInput = z.infer<typeof cartItemSchema>;
export type WishlistItemInput = z.infer<typeof wishlistItemSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;