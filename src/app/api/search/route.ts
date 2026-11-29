import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!q || q.length < 2) {
      return NextResponse.json({ suggestions: [], products: [] });
    }

    const [suggestions, products] = await Promise.all([
      Product.find(
        { $text: { $search: q }, isActive: true },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(5)
        .select('name slug category')
        .lean(),
      Product.find(
        { $text: { $search: q }, isActive: true },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .limit(limit)
        .select('name slug price originalPrice discount images category rating')
        .lean(),
    ]);

    return NextResponse.json({
      suggestions: suggestions.map((p) => ({ name: p.name, slug: p.slug, category: p.category })),
      products,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    );
  }
}