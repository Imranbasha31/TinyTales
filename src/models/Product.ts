import mongoose, { Document, Schema, models } from 'mongoose';

export interface IProductVariant {
  _id?: mongoose.Types.ObjectId;
  name: string;
  sku: string;
  price: number;
  originalPrice?: number;
  stock: number;
  attributes: Record<string, string>;
  images: string[];
}

export interface IProductSpecification {
  key: string;
  value: string;
}

export interface IProductImage {
  url: string;
  publicId?: string;
  alt?: string;
  isPrimary: boolean;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  subcategory?: string;
  brand?: string;
  images: IProductImage[];
  price: number;
  originalPrice?: number;
  discount?: number;
  stock: number;
  sku: string;
  variants?: IProductVariant[];
  specifications: IProductSpecification[];
  ageGroup?: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductImageSchema = new Schema<IProductImage>({
  url: { type: String, required: true },
  publicId: { type: String },
  alt: { type: String },
  isPrimary: { type: Boolean, default: false },
});

const ProductVariantSchema = new Schema<IProductVariant>({
  name: { type: String, required: true },
  sku: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  stock: { type: Number, required: true, default: 0 },
  attributes: { type: Map, of: String },
  images: [String],
});

const ProductSpecificationSchema = new Schema<IProductSpecification>({
  key: { type: String, required: true },
  value: { type: String, required: true },
});

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true, maxlength: 300 },
  category: { type: String, required: true, index: true },
  subcategory: { type: String, index: true },
  brand: { type: String, trim: true },
  images: [ProductImageSchema],
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number },
  discount: { type: Number, default: 0, min: 0, max: 100 },
  stock: { type: Number, required: true, default: 0, min: 0 },
  sku: { type: String, required: true, unique: true, trim: true },
  variants: [ProductVariantSchema],
  specifications: [ProductSpecificationSchema],
  ageGroup: { type: String },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true,
});

ProductSchema.index({ name: 'text', description: 'text', shortDescription: 'text' });
ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ isFeatured: 1, isActive: 1 });
ProductSchema.index({ isBestseller: 1, isActive: 1 });
ProductSchema.index({ isNewArrival: 1, isActive: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ createdAt: -1 });

ProductSchema.virtual('discountedPrice').get(function () {
  if (this.discount && this.discount > 0) {
    return Math.round(this.price * (1 - this.discount / 100));
  }
  return this.price;
});

ProductSchema.set('toJSON', { virtuals: true });
ProductSchema.set('toObject', { virtuals: true });

export default models.Product || mongoose.model<IProduct>('Product', ProductSchema);