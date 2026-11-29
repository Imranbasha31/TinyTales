import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { cartItemSchema } from '@/lib/validations';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

async function getCartIdentifier() {
  const session = await getServerSession(authOptions);
  if (session?.user) {
    return { userId: session.user.id };
  }
  return { sessionId: 'anonymous' };
}

export async function GET() {
  try {
    await connectDB();

    const identifier = await getCartIdentifier();
    const query = identifier.userId ? { userId: identifier.userId } : { sessionId: identifier.sessionId };

    let cart = await Cart.findOne(query).populate('items.productId').lean();

    if (!cart) {
      return NextResponse.json({ items: [], subtotal: 0, itemCount: 0 });
    }

    const items = cart.items.map((item: any) => ({
      ...item,
      product: item.productId,
    }));

    const subtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum: number, item: any) => sum + item.quantity, 0);

    return NextResponse.json({ items, subtotal, itemCount });
  } catch (error) {
    console.error('Get cart error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = cartItemSchema.parse(body);

    await connectDB();

    const product = await Product.findById(validatedData.productId);
    if (!product || !product.isActive) {
      return NextResponse.json(
        { error: 'Product not found or unavailable' },
        { status: 404 }
      );
    }

    if (product.stock < validatedData.quantity) {
      return NextResponse.json(
        { error: 'Insufficient stock' },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    const sessionId = userId ? undefined : 'anonymous';

    const query = userId ? { userId } : { sessionId: 'anonymous' };

    // Use findOneAndUpdate with atomic operations to prevent race conditions
    let cart = await Cart.findOneAndUpdate(
      query,
      {
        $setOnInsert: {
          userId: session?.user?.id,
          sessionId: 'anonymous',
          items: [],
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const existingItemIndex = cart.items.findIndex(
      (item) =>
        item.productId.toString() === validatedData.productId &&
        JSON.stringify(item.variant?.attributes) === JSON.stringify(validatedData.variant?.attributes)
    );

    if (existingItemIndex > -1) {
      const newQuantity = cart.items[existingItemIndex].quantity + validatedData.quantity;
      if (product.stock < newQuantity) {
        return NextResponse.json(
          { error: 'Insufficient stock' },
          { status: 400 }
        );
      }
      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      cart.items.push({
        productId: validatedData.productId,
        quantity: validatedData.quantity,
        variant: validatedData.variant,
        price: product.price,
      });
    }

    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate('items.productId').lean();
    const items = populatedCart!.items.map((item: any) => ({
      ...item,
      product: item.productId,
    }));
    const subtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum: number, item: any) => sum + item.quantity, 0);

    return NextResponse.json({ items, subtotal, itemCount });
  } catch (error) {
    console.error('Add to cart error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId, quantity, variant } = body;

    if (!productId || quantity === undefined) {
      return NextResponse.json(
        { error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    const sessionId = userId ? undefined : 'anonymous';

    const query = userId ? { userId } : { sessionId: 'anonymous' };

    const cart = await Cart.findOne(query);
    if (!cart) {
      return NextResponse.json(
        { error: 'Cart not found' },
        { status: 404 }
      );
    }

    const itemIndex = cart.items.findIndex(
      (item) =>
        item.productId.toString() === productId &&
        JSON.stringify(item.variant?.attributes) === JSON.stringify(variant?.attributes)
    );

    if (itemIndex === -1) {
      return NextResponse.json(
        { error: 'Item not found in cart' },
        { status: 404 }
      );
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      const product = await Product.findById(productId);
      if (!product || product.stock < quantity) {
        return NextResponse.json(
          { error: 'Insufficient stock' },
          { status: 400 }
        );
      }
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate('items.productId').lean();
    const items = populatedCart!.items.map((item: any) => ({
      ...item,
      product: item.productId,
    }));
    const subtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum: number, item: any) => sum + item.quantity, 0);

    return NextResponse.json({ items, subtotal, itemCount });
  } catch (error) {
    console.error('Update cart error:', error);
    return NextResponse.json(
      { error: 'Failed to update cart' },
      { status: 500 }
    );
  }
}