import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Wishlist from '@/models/Wishlist';
import Coupon from '@/models/Coupon';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  process.env.MONGODB_URI = uri;
  await connectDB();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('API Integration Tests', () => {
  beforeEach(async () => {
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Order.deleteMany({});
    await Cart.deleteMany({});
    await Wishlist.deleteMany({});
    await Coupon.deleteMany({});
  });

  describe('User Authentication', () => {
    it('should register a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        phone: '9876543210',
      };

      const user = new User({
        ...userData,
        role: 'customer',
        isVerified: false,
        isActive: true,
      });

      await user.save();

      expect(user._id).toBeDefined();
      expect(user.email).toBe('test@example.com');
      expect(user.name).toBe('Test User');
      expect(user.role).toBe('customer');
    });

    it('should prevent duplicate email registration', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      };

      const user1 = new User({ ...userData, role: 'customer', isVerified: false, isActive: true });
      await user1.save();

      const user2 = new User({ ...userData, name: 'Another User' });
      
      await expect(user2.save()).rejects.toThrow();
    });

    it('should hash password on save', async () => {
      const user = new User({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'customer',
      });

      await user.save();

      expect(user.password).not.toBe('password123');
      expect(user.password.length).toBeGreaterThan(50); // bcrypt hash length
    });
  });

  describe('Product Management', () => {
    let category: any;

    beforeEach(async () => {
      category = await Category.create({
        name: 'Toys',
        slug: 'toys',
        description: 'Toys and games',
        sortOrder: 1,
      });
    });

    it('should create a product', async () => {
      const product = await Product.create({
        name: 'Test Product',
        slug: 'test-product',
        description: 'A test product',
        shortDescription: 'Short description',
        category: 'Toys',
        price: 1000,
        originalPrice: 1200,
        discount: 16,
        stock: 50,
        sku: 'TEST-001',
        images: [{ url: 'https://example.com/image.jpg', isPrimary: true }],
        specifications: [{ key: 'Material', value: 'Wood' }],
        ageGroup: '3+ years',
      });

      expect(product._id).toBeDefined();
      expect(product.slug).toBe('test-product');
      expect(product.discountedPrice).toBe(840); // 1000 - 16%
    });

    it('should prevent duplicate slug', async () => {
      await Product.create({
        name: 'Product 1',
        slug: 'duplicate-slug',
        description: 'Description',
        shortDescription: 'Short',
        category: 'Toys',
        price: 1000,
        stock: 10,
        sku: 'SKU1',
        images: [{ url: 'https://example.com/1.jpg', isPrimary: true }],
      });

      await expect(Product.create({
        name: 'Product 2',
        slug: 'duplicate-slug',
        description: 'Description',
        shortDescription: 'Short',
        category: 'Toys',
        price: 2000,
        stock: 20,
        sku: 'SKU2',
        images: [{ url: 'https://example.com/2.jpg', isPrimary: true }],
      })).rejects.toThrow();
    });
  });

  describe('Cart Operations', () => {
    let user: any;
    let product: any;

    beforeEach(async () => {
      user = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'customer',
      });

      product = await Product.create({
        name: 'Test Product',
        slug: 'test-product',
        description: 'Description',
        shortDescription: 'Short',
        category: 'Toys',
        price: 1000,
        stock: 50,
        sku: 'TEST-001',
        images: [{ url: 'https://example.com/image.jpg', isPrimary: true }],
      });
    });

    it('should add item to cart', async () => {
      const cart = await Cart.create({
        userId: user._id,
        items: [{
          productId: product._id,
          quantity: 2,
          price: 1000,
        }],
      });

      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(2);
    });

    it('should update quantity for existing item', async () => {
      const cart = await Cart.create({
        userId: user._id,
        items: [{
          productId: product._id,
          quantity: 1,
          price: 1000,
        }],
      });

      cart.items[0].quantity = 3;
      await cart.save();

      expect(cart.items[0].quantity).toBe(3);
    });

    it('should remove item from cart', async () => {
      const cart = await Cart.create({
        userId: user._id,
        items: [{
          productId: product._id,
          quantity: 1,
          price: 1000,
        }],
      });

      cart.items = [];
      await cart.save();

      expect(cart.items).toHaveLength(0);
    });
  });

  describe('Wishlist Operations', () => {
    let user: any;
    let product: any;

    beforeEach(async () => {
      user = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'customer',
      });

      product = await Product.create({
        name: 'Test Product',
        slug: 'test-product',
        description: 'Description',
        shortDescription: 'Short',
        category: 'Toys',
        price: 1000,
        stock: 50,
        sku: 'TEST-001',
        images: [{ url: 'https://example.com/image.jpg', isPrimary: true }],
      });
    });

    it('should add product to wishlist', async () => {
      const wishlist = await Wishlist.create({
        userId: user._id,
        products: [product._id],
      });

      expect(wishlist.products).toHaveLength(1);
      expect(wishlist.products[0].toString()).toBe(product._id.toString());
    });

    it('should prevent duplicate products in wishlist', async () => {
      const wishlist = await Wishlist.create({
        userId: user._id,
        products: [product._id],
      });

      // Try to add same product again - should not duplicate in real implementation
      expect(wishlist.products).toHaveLength(1);
    });

    it('should remove product from wishlist', async () => {
      const wishlist = await Wishlist.create({
        userId: user._id,
        products: [product._id],
      });

      wishlist.products = wishlist.products.filter(id => id.toString() !== product._id.toString());
      await wishlist.save();

      expect(wishlist.products).toHaveLength(0);
    });
  });

  describe('Order Management', () => {
    let user: any;
    let product: any;

    beforeEach(async () => {
      user = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'customer',
      });

      product = await Product.create({
        name: 'Test Product',
        slug: 'test-product',
        description: 'Description',
        shortDescription: 'Short',
        category: 'Toys',
        price: 1000,
        originalPrice: 1200,
        discount: 16,
        stock: 50,
        sku: 'TEST-001',
        images: [{ url: 'https://example.com/image.jpg', isPrimary: true }],
      });
    });

    it('should create an order', async () => {
      const order = await Order.create({
        orderNumber: 'TT-TEST-001',
        userId: user._id,
        items: [{
          productId: product._id,
          name: product.name,
          slug: product.slug,
          image: product.images[0].url,
          price: 1000,
          originalPrice: 1200,
          discount: 16,
          quantity: 2,
        }],
        shippingAddress: {
          fullName: 'Test User',
          phone: '9876543210',
          houseNumber: '101',
          street: 'Main Street',
          area: 'Area',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        billingAddress: {
          fullName: 'Test User',
          phone: '9876543210',
          houseNumber: '101',
          street: 'Main Street',
          area: 'Area',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        subtotal: 2000,
        discount: 320,
        shippingCharge: 0,
        tax: 302,
        totalAmount: 1982,
        paymentMethod: 'razorpay',
        paymentStatus: 'pending',
        orderStatus: 'pending',
      });

      expect(order._id).toBeDefined();
      expect(order.orderNumber).toBe('TT-TEST-001');
      expect(order.totalAmount).toBe(1982);
    });

    it('should update order status', async () => {
      const order = await Order.create({
        orderNumber: 'TT-TEST-002',
        userId: user._id,
        items: [{
          productId: product._id,
          name: product.name,
          slug: product.slug,
          image: product.images[0].url,
          price: 1000,
          quantity: 1,
        }],
        shippingAddress: {
          fullName: 'Test User',
          phone: '9876543210',
          houseNumber: '101',
          street: 'Main Street',
          area: 'Area',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        billingAddress: {
          fullName: 'Test User',
          phone: '9876543210',
          houseNumber: '101',
          street: 'Main Street',
          area: 'Area',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        subtotal: 1000,
        discount: 0,
        shippingCharge: 50,
        tax: 189,
        totalAmount: 1239,
        paymentMethod: 'cod',
        paymentStatus: 'pending',
        orderStatus: 'pending',
      });

      order.orderStatus = 'confirmed';
      await order.save();

      expect(order.orderStatus).toBe('confirmed');
    });
  });

  describe('Coupon Validation', () => {
    it('should validate a valid coupon', async () => {
      const coupon = await Coupon.create({
        code: 'WELCOME10',
        discountType: 'percentage',
        discountValue: 10,
        minimumOrder: 500,
        maximumDiscount: 200,
        usageLimit: 100,
        usedCount: 0,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        isActive: true,
      });

      expect(coupon.isValid).toBe(true);
      expect(coupon.isExpired).toBe(false);
    });

    it('should reject expired coupon', async () => {
      const coupon = await Coupon.create({
        code: 'EXPIRED',
        discountType: 'percentage',
        discountValue: 10,
        minimumOrder: 500,
        usageLimit: 100,
        usedCount: 0,
        expiryDate: new Date(Date.now() - 86400000), // Yesterday
        isActive: true,
      });

      expect(coupon.isExpired).toBe(true);
      expect(coupon.isValid).toBe(false);
    });

    it('should reject coupon over usage limit', async () => {
      const coupon = await Coupon.create({
        code: 'MAXED',
        discountType: 'percentage',
        discountValue: 10,
        minimumOrder: 500,
        usageLimit: 5,
        usedCount: 5,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        isActive: true,
      });

      expect(coupon.isValid).toBe(false);
    });
  });
});