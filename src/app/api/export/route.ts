import { NextRequest } from 'next/server';
import { endpoint, token } from '@/lib/http';
import { exportCopy } from '@/lib/export-copy';
import { service } from '@/lib/server';
export async function GET(req: NextRequest) {
  return endpoint(req, async () => {
    const copy = exportCopy(
      (await service.state(token(req))) as Record<string, unknown>,
    );
    return new Response(copy, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="yootor-copy.txt"',
      },
    });
  });
}
