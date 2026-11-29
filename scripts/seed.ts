import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Coupon from '@/models/Coupon';

const categories = [
  {
    name: 'Toys & Games',
    slug: 'toys',
    description: 'Thoughtfully chosen toys that spark imagination and joy.',
    image: { url: 'https://images.unsplash.com/photo-1649843263763-c7a9e29d5ea2?w=800&q=80' },
    sortOrder: 1,
  },
  {
    name: 'Baby Clothing',
    slug: 'baby-clothing',
    description: 'Soft, gentle outfits for your newest little one.',
    image: { url: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80' },
    sortOrder: 2,
  },
  {
    name: "Kids' Fashion",
    slug: 'clothing',
    description: "Little looks with big personality, every day.",
    image: { url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80' },
    sortOrder: 3,
  },
  {
    name: 'Storybooks',
    slug: 'storybooks',
    description: 'Stories that spark imagination at bedtime and beyond.',
    image: { url: 'https://images.unsplash.com/photo-1455884981818-54cb785db6fc?w=800&q=80' },
    sortOrder: 4,
  },
  {
    name: 'Learning & Education',
    slug: 'learning',
    description: 'Educational toys and books for curious growing minds.',
    image: { url: 'https://images.unsplash.com/photo-1600987608520-29713f8cc23e?w=800&q=80' },
    sortOrder: 5,
  },
  {
    name: 'Baby Essentials',
    slug: 'baby-essentials',
    description: 'Everyday essentials, thoughtfully designed for babies.',
    image: { url: 'https://images.unsplash.com/photo-1567693016113-11e231136524?w=800&q=80' },
    sortOrder: 6,
  },
  {
    name: 'Arts & Crafts',
    slug: 'arts-crafts',
    description: 'Creative kits for little hands to make and explore.',
    image: { url: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800&q=80' },
    sortOrder: 7,
  },
  {
    name: 'Gifts & Accessories',
    slug: 'gifts',
    description: 'Delightful gifts and accessories for every occasion.',
    image: { url: 'https://images.unsplash.com/photo-1513780194864-9ac1138f93ac?w=800&q=80' },
    sortOrder: 8,
  },
];

const products = [
  // Toys
  {
    name: 'Wooden Building Blocks Set',
    slug: 'wooden-building-blocks-set',
    description: 'Classic wooden building blocks that encourage creativity, motor skills and hours of open-ended play. Made from sustainably sourced wood with non-toxic finishes.',
    shortDescription: 'Classic wooden blocks for creative play and motor skill development.',
    category: 'Toys & Games',
    subcategory: 'Building Toys',
    price: 1499,
    originalPrice: 1899,
    discount: 21,
    stock: 45,
    sku: 'TOY-BLK-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1649843263763-c7a9e29d5ea2?w=600&q=80', isPrimary: true, alt: 'Wooden Building Blocks Set' },
      { url: 'https://images.unsplash.com/photo-1649843263765-d283d30f2d8f?w=600&q=80', isPrimary: false, alt: 'Blocks in play' },
    ],
    specifications: [
      { key: 'Material', value: 'Sustainable Wood' },
      { key: 'Pieces', value: '60' },
      { key: 'Finish', value: 'Non-toxic water-based' },
      { key: 'Age Range', value: '2+ years' },
    ],
    ageGroup: '2+ years',
    isFeatured: true,
    isBestseller: true,
    isNewArrival: false,
  },
  {
    name: 'Plush Bunny Companion',
    slug: 'plush-bunny-companion',
    description: 'Ultra-soft plush bunny that becomes a cherished bedtime companion. Made with hypoallergenic materials.',
    shortDescription: 'Ultra-soft plush bunny for bedtime cuddles.',
    category: 'Toys & Games',
    subcategory: 'Plush Toys',
    price: 1099,
    originalPrice: null,
    discount: 0,
    stock: 60,
    sku: 'TOY-PLS-002',
    images: [
      { url: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600&q=80', isPrimary: true, alt: 'Plush Bunny' },
    ],
    specifications: [
      { key: 'Material', value: 'Hypoallergenic Plush' },
      { key: 'Size', value: '30cm' },
      { key: 'Care', value: 'Machine washable' },
      { key: 'Age Range', value: '0+ years' },
    ],
    ageGroup: '0+ years',
    isNewArrival: true,
  },
  // Baby Clothing
  {
    name: 'Organic Cotton Baby Onesie',
    slug: 'organic-cotton-baby-onesie',
    description: 'Soft, breathable organic cotton onesie with snap closures for easy changes. Gentle on delicate skin.',
    shortDescription: 'Soft organic cotton onesie with snap closures.',
    category: 'Baby Clothing',
    subcategory: 'Onesies',
    price: 799,
    originalPrice: null,
    discount: 0,
    stock: 80,
    sku: 'BCL-ONS-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80', isPrimary: true, alt: 'Organic Cotton Onesie' },
    ],
    specifications: [
      { key: 'Material', value: '100% Organic Cotton' },
      { key: 'Closure', value: 'Snap buttons' },
      { key: 'Care', value: 'Machine washable' },
      { key: 'Age Range', value: '0-12 months' },
    ],
    ageGroup: '0-12 months',
    isNewArrival: true,
  },
  {
    name: 'Baby Essential Gift Set',
    slug: 'baby-essential-gift-set',
    description: 'Complete baby care set with organic cotton onesies, soft blanket, and gentle washcloths. Perfect for newborns.',
    shortDescription: 'Complete baby care set for newborns.',
    category: 'Baby Essentials',
    subcategory: 'Gift Sets',
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    stock: 35,
    sku: 'BES-GFT-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1567693016113-11e231136524?w=600&q=80', isPrimary: true, alt: 'Baby Essential Gift Set' },
    ],
    specifications: [
      { key: 'Includes', value: '3 onesies, 1 blanket, 3 washcloths' },
      { key: 'Material', value: 'Organic Cotton' },
      { key: 'Care', value: 'Machine washable' },
      { key: 'Age Range', value: '0-12 months' },
    ],
    ageGroup: '0-12 months',
    isBestseller: true,
  },
  // Kids Fashion
  {
    name: 'Little Explorer Denim Jacket',
    slug: 'little-explorer-denim-jacket',
    description: 'A timeless denim jacket for little adventurers, built for everyday adventures. Durable and stylish.',
    shortDescription: 'Durable denim jacket for little explorers.',
    category: "Kids' Fashion",
    subcategory: 'Outerwear',
    price: 2299,
    originalPrice: 2799,
    discount: 18,
    stock: 40,
    sku: 'KFW-OUT-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80', isPrimary: true, alt: 'Denim Jacket' },
    ],
    specifications: [
      { key: 'Material', value: '100% Cotton Denim' },
      { key: 'Closure', value: 'Button front' },
      { key: 'Care', value: 'Machine washable' },
      { key: 'Age Range', value: '2-6 years' },
    ],
    ageGroup: '2-6 years',
    isFeatured: false,
    isBestseller: false,
  },
  {
    name: 'Tiny Dancer Ballet Dress',
    slug: 'tiny-dancer-ballet-dress',
    description: 'A twirl-worthy ballet dress for little dancers who love to shine. Soft tulle with comfortable lining.',
    shortDescription: 'Twirl-worthy ballet dress for little dancers.',
    category: "Kids' Fashion",
    subcategory: 'Dresses',
    price: 1699,
    originalPrice: 2199,
    discount: 23,
    stock: 25,
    sku: 'KFW-DRS-002',
    images: [
      { url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', isPrimary: true, alt: 'Ballet Dress' },
    ],
    specifications: [
      { key: 'Material', value: 'Soft Tulle & Cotton Lining' },
      { key: 'Closure', value: 'Back zipper' },
      { key: 'Care', value: 'Hand wash recommended' },
      { key: 'Age Range', value: '2-8 years' },
    ],
    ageGroup: '2-8 years',
    isFeatured: false,
    isBestseller: false,
  },
  // Storybooks
  {
    name: 'Bedtime Stories Collection',
    slug: 'bedtime-stories-collection',
    description: 'A beautifully illustrated collection of bedtime stories to spark imagination. Perfect for nightly reading rituals.',
    shortDescription: 'Illustrated bedtime stories for sweet dreams.',
    category: 'Storybooks',
    subcategory: 'Collections',
    price: 899,
    originalPrice: null,
    discount: 0,
    stock: 50,
    sku: 'SBK-COL-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1455884981818-54cb785db6fc?w=600&q=80', isPrimary: true, alt: 'Bedtime Stories Collection' },
    ],
    specifications: [
      { key: 'Pages', value: '128' },
      { key: 'Stories', value: '12' },
      { key: 'Language', value: 'English' },
      { key: 'Age Range', value: '3-7 years' },
    ],
    ageGroup: '3-7 years',
    isFeatured: true,
    isBestseller: true,
  },
  {
    name: 'Picture Book Treasury',
    slug: 'picture-book-treasury',
    description: 'Treasury of classic picture books with gorgeous illustrations. A keepsake for growing libraries.',
    shortDescription: 'Classic picture books with gorgeous illustrations.',
    category: 'Storybooks',
    subcategory: 'Treasury',
    price: 799,
    originalPrice: null,
    discount: 0,
    stock: 40,
    sku: 'SBK-TRS-002',
    images: [
      { url: 'https://images.unsplash.com/photo-1533561304446-88a43deb6229?w=600&q=80', isPrimary: true, alt: 'Picture Book Treasury' },
    ],
    specifications: [
      { key: 'Pages', value: '160' },
      { key: 'Stories', value: '10' },
      { key: 'Language', value: 'English' },
      { key: 'Age Range', value: '3-6 years' },
    ],
    ageGroup: '3-6 years',
  },
  // Learning & Education
  {
    name: 'Alphabet Learning Puzzle',
    slug: 'alphabet-learning-puzzle',
    description: 'Interactive wooden alphabet puzzle that makes learning letters fun and tactile. Develops letter recognition and fine motor skills.',
    shortDescription: 'Interactive wooden alphabet puzzle for early learning.',
    category: 'Learning & Education',
    subcategory: 'Puzzles',
    price: 1199,
    originalPrice: 1499,
    discount: 20,
    stock: 55,
    sku: 'LRE-PUZ-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1600987608520-29713f8cc23e?w=600&q=80', isPrimary: true, alt: 'Alphabet Puzzle' },
    ],
    specifications: [
      { key: 'Material', value: 'Sustainable Wood' },
      { key: 'Pieces', value: '26 letters + board' },
      { key: 'Finish', value: 'Non-toxic' },
      { key: 'Age Range', value: '2+ years' },
    ],
    ageGroup: '2+ years',
    isFeatured: false,
    isBestseller: false,
  },
  {
    name: 'Watercolour Art Set',
    slug: 'watercolour-art-set',
    description: 'Non-toxic watercolour set with brushes and paper for creative little artists. Includes 12 vibrant colors.',
    shortDescription: 'Complete watercolour set for young artists.',
    category: 'Arts & Crafts',
    subcategory: 'Painting',
    price: 1299,
    originalPrice: null,
    discount: 0,
    stock: 45,
    sku: 'ART-WTR-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1560421683-6856ea585c78?w=600&q=80', isPrimary: true, alt: 'Watercolour Art Set' },
    ],
    specifications: [
      { key: 'Colors', value: '12' },
      { key: 'Includes', value: 'Brushes, palette, paper pad' },
      { key: 'Type', value: 'Non-toxic watercolour' },
      { key: 'Age Range', value: '4+ years' },
    ],
    ageGroup: '4+ years',
  },
  // Gifts
  {
    name: 'Keepsake Memory Box',
    slug: 'keepsake-memory-box',
    description: 'A beautiful keepsake box to store your little one\'s first memories. Personalizable with name and date.',
    shortDescription: 'Personalizable keepsake box for precious memories.',
    category: 'Gifts & Accessories',
    subcategory: 'Memory Boxes',
    price: 1799,
    originalPrice: 2199,
    discount: 18,
    stock: 30,
    sku: 'GFT-MEM-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1513780194864-9ac1138f93ac?w=600&q=80', isPrimary: true, alt: 'Keepsake Memory Box' },
    ],
    specifications: [
      { key: 'Material', value: 'Premium Wood' },
      { key: 'Dimensions', value: '25x18x10 cm' },
      { key: 'Personalization', value: 'Name & Date engraving' },
      { key: 'Age Range', value: 'All ages' },
    ],
    ageGroup: 'All ages',
  },
  {
    name: 'Silicone Feeding Set',
    slug: 'silicone-feeding-set',
    description: 'Soft silicone feeding set designed for little hands learning to self-feed. Includes plate, bowl, spoon, and cup.',
    shortDescription: 'Complete silicone feeding set for self-feeding.',
    category: 'Baby Essentials',
    subcategory: 'Feeding',
    price: 899,
    originalPrice: 1199,
    discount: 25,
    stock: 65,
    sku: 'BES-FED-001',
    images: [
      { url: 'https://images.unsplash.com/photo-1649843263765-d283d30f2d8f?w=600&q=80', isPrimary: true, alt: 'Silicone Feeding Set' },
    ],
    specifications: [
      { key: 'Material', value: 'Food-grade Silicone' },
      { key: 'Includes', value: 'Plate, bowl, spoon, cup' },
      { key: 'Care', value: 'Dishwasher safe' },
      { key: 'Age Range', value: '6+ months' },
    ],
    ageGroup: '6+ months',
    isBestseller: true,
  },
];

const coupons = [
  {
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minimumOrder: 500,
    maximumDiscount: 200,
    usageLimit: 100,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  },
  {
    code: 'FREESHIP',
    discountType: 'fixed',
    discountValue: 50,
    minimumOrder: 999,
    usageLimit: 50,
    expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
  },
  {
    code: 'SAVE20',
    discountType: 'percentage',
    discountValue: 20,
    minimumOrder: 1500,
    maximumDiscount: 500,
    usageLimit: 25,
    expiryDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
  },
];

async function seed() {
  try {
    await connectDB();

    console.log('Seeding database...');

    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Coupon.deleteMany({});

    console.log('Cleared existing data');

    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    const categoryMap = new Map();
    createdCategories.forEach((cat) => {
      categoryMap.set(cat.name, cat._id);
    });

    const productsWithCategory = products.map((product) => ({
      ...product,
      category: product.category,
    }));

    const createdProducts = await Product.insertMany(productsWithCategory);
    console.log(`Created ${createdProducts.length} products`);

    await Coupon.insertMany(coupons);
    console.log('Created coupons');

    const adminPassword = await bcrypt.hash('TinyTalesAdmin2024!', 12);
    await User.create({
      name: 'Admin',
      email: 'admin@tinytales.in',
      password: adminPassword,
      role: 'admin',
      isVerified: true,
      isActive: true,
    });
    console.log('Created admin user');

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();