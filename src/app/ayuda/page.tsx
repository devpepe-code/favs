import Link from 'next/link';
import { HelpCircle, Mail } from 'lucide-react';
import { ChatTrigger } from '@/components/shared/ChatTrigger';

export default function AyudaPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
          <HelpCircle className="h-8 w-8 text-amber-500" />
          Centro de ayuda
        </h1>
        <p className="mt-2 text-slate-600">
          Resolvemos tus dudas sobre Favorcitos
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">¿Cómo reservo un servicio?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Busca el tipo de servicio que necesitas, elige un tasker verificado y haz clic en &quot;Reservar ahora&quot;. El tasker confirmará la reserva y acordarán fecha y hora.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">¿Cómo ofrezco mis servicios?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Regístrate como tasker, completa tu perfil con los servicios que ofreces y las colonias donde trabajas. Los clientes te encontrarán cuando busquen en tu zona.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">¿Los pagos son seguros?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Sí. El pago se retiene de forma segura hasta que el trabajo esté completado. Así protegemos tanto al cliente como al tasker.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="font-semibold text-slate-900">¿Necesitas más ayuda?</h2>
          <p className="mt-2 text-sm text-slate-600">
            Contáctanos por cualquiera de estos medios:
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="mailto:soporte@favorcitos.com"
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50"
            >
              <Mail className="h-4 w-4 text-amber-500" />
              soporte@favorcitos.com
            </a>
            <ChatTrigger className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50" />
          </div>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm text-amber-600 hover:underline">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
