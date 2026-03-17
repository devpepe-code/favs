import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = body.message?.trim();
    if (!message) {
      return NextResponse.json({ error: 'Mensaje requerido' }, { status: 400 });
    }
    // Por ahora guardamos el mensaje en consola. En producción podrías:
    // - Enviar email con nodemailer, Resend, etc.
    // - Guardar en base de datos
    // - Integrar con un servicio de chat
    console.log('[Contact] Nuevo mensaje:', message);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Error al enviar' }, { status: 500 });
  }
}
