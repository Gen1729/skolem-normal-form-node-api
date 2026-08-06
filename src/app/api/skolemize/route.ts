import { NextResponse } from 'next/server';
import { transformFormulaToResponse } from '../../../lib/skolem';

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        input: '',
        error: {
          code: 'INVALID_JSON',
          stage: 'request',
          message: 'JSON の解析に失敗しました。',
        },
      },
      { status: 400 },
    );
  }

  const formula = typeof body === 'object' && body !== null ? (body as { formula?: unknown }).formula : undefined;

  if (typeof formula !== 'string' || formula.trim() === '') {
    return NextResponse.json(
      {
        ok: false,
        input: formula ?? '',
        error: {
          code: 'INVALID_REQUEST',
          stage: 'request',
          message: 'formula を文字列で指定してください。',
        },
      },
      { status: 400 },
    );
  }

  const response = transformFormulaToResponse(formula);
  return NextResponse.json(response, { status: response.ok ? 200 : 400 });
}