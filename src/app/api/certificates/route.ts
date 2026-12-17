import { NextRequest, NextResponse } from 'next/server';
import { fetchCertificates, fetchCertificateById } from '@/services/api';

export const dynamic = 'force-dynamic';
export const revalidate = 60;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const certificate = await fetchCertificateById(id);
      if (!certificate) {
        return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
      }
      return NextResponse.json(certificate);
    }

    const certificates = await fetchCertificates();
    return NextResponse.json(certificates);
  } catch (err) {
    console.error('API /api/certificates error:', err);
    return NextResponse.json({ error: 'Failed to fetch certificate data' }, { status: 500 });
  }
}
