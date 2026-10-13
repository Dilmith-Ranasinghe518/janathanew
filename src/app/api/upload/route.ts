import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { requireAdmin } from '@/lib/auth';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

// Only plain raster images: no SVG/HTML, which could run scripts when served from our domain
const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

function hasImageSignature(buffer: Buffer, mime: string) {
  if (mime === 'image/jpeg') return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mime === 'image/png') return buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (mime === 'image/gif') return buffer.subarray(0, 4).toString('ascii') === 'GIF8';
  if (mime === 'image/webp') {
    return buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;

    const data = await request.formData();
    const file = data.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { success: false, error: 'Only JPG, PNG, WEBP or GIF images can be uploaded.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ success: false, error: 'Image is too large (max 8 MB).' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Check the file content really is that image type, not just the declared type
    if (!hasImageSignature(buffer, file.type)) {
      return NextResponse.json({ success: false, error: 'File is not a valid image.' }, { status: 400 });
    }

    // Ensure uploads folder exists
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadsDir, { recursive: true });

    // Safe filename: sanitised base name + extension derived from the verified type
    const baseName = path
      .basename(file.name, path.extname(file.name))
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 60);
    const uniqueFilename = `${Date.now()}-${baseName || 'image'}${ext}`;
    await writeFile(path.join(uploadsDir, uniqueFilename), buffer);

    return NextResponse.json({ success: true, url: `/uploads/${uniqueFilename}` });
  } catch (error: unknown) {
    console.error('Upload failed:', error);
    return NextResponse.json({ success: false, error: 'File upload failed' }, { status: 500 });
  }
}
