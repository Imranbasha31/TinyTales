import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { paginationSchema } from '@/lib/validations';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const validatedParams = paginationSchema.parse(Object.fromEntries(searchParams));

    const { page, limit, search, sort } = validatedParams;

    const query: Record<string, unknown> = {};

    if (search) {
      query.$text = { $search: search };
    }

    let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort) {
      switch (sort) {
        case 'stock-low':
          sortOption = { stock: 1 };
          break;
        case 'stock-high':
          sortOption = { stock: -1 };
          break;
        case 'name-asc':
          sortOption = { name: 1 };
          break;
      }
    }

    const skip = (page - 1) * limit;
    const [products, total, lowStockCount, outOfStockCount] = await Promise.all([
      Product.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
      Product.countDocuments({ stock: { $lt: 10, $gt: 0 }, isActive: true }),
      Product.countDocuments({ stock: 0, isActive: true }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      summary: {
        lowStock: lowStockCount,
        outOfStock: outOfStockCount,
      },
    });
  } catch (error) {
    console.error('Admin inventory error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inventory' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productId, stock, operation } = await request.json();

    if (!productId || stock === undefined || !operation) {
      return NextResponse.json(
        { error: 'Product ID, stock amount, and operation are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    if (operation === 'add') {
      product.stock += stock;
    } else if (operation === 'subtract') {
      product.stock = Math.max(0, product.stock - stock);
    } else if (operation === 'set') {
      product.stock = stock;
    } else {
      return NextResponse.json(
        { error: 'Invalid operation. Use add, subtract, or set' },
        { status: 400 }
      );
    }

    await product.save();

    return NextResponse.json(product);
  } catch (error) {
    console.error('Update inventory error:', error);
    return NextResponse.json(
      { error: 'Failed to update inventory' },
      { status: 500 }
    );
  }
}