import { NextRequest, NextResponse } from 'next/server';
import { escapeRegex, isAdmin, requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Part from '@/models/Part';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);

    const query = searchParams.get('q');
    const brand = searchParams.get('brand');
    const model = searchParams.get('model');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    // Hidden items are only returned to a logged-in admin
    const includeHidden =
      (searchParams.get('includeHidden') === 'true' || searchParams.get('portal') === 'true') && isAdmin(request);
    const sort = searchParams.get('sort') || 'newest';
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = {};

    // Strictly filter out hidden parts on public site
    if (!includeHidden) {
      filter.isVisible = { $ne: false };
    }

    if (brand && brand !== 'all') {
      filter.brand = { $regex: new RegExp(`^${escapeRegex(brand)}$`, 'i') };
    }

    if (model && model !== 'all') {
      filter.vehicleModels = { $regex: new RegExp(escapeRegex(model), 'i') };
    }

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    if (query) {
      const safeQuery = escapeRegex(query);
      filter.$or = [
        { name: { $regex: safeQuery, $options: 'i' } },
        { partNumber: { $regex: safeQuery, $options: 'i' } },
        { description: { $regex: safeQuery, $options: 'i' } },
        { vehicleModels: { $regex: safeQuery, $options: 'i' } },
      ];
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let sortOption: Record<string, any> = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { priceLKR: 1 };
    if (sort === 'price_desc') sortOption = { priceLKR: -1 };
    if (sort === 'name_asc') sortOption = { name: 1 };

    const parts = await Part.find(filter).sort(sortOption).limit(limit).lean();

    return NextResponse.json(
      {
        success: true,
        count: parts.length,
        data: parts,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch parts';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const body = await request.json();

    if (!body.name || !body.brand) {
      return NextResponse.json(
        { success: false, error: 'Name and brand are required.' },
        { status: 400 }
      );
    }

    const newPart = await Part.create({
      ...body,
      partNumber: body.partNumber ? body.partNumber.trim() : '',
      priceLKR: body.priceLKR || 0,
      stock: body.stock !== undefined ? body.stock : 10,
    });
    return NextResponse.json({ success: true, data: newPart }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to create part';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
