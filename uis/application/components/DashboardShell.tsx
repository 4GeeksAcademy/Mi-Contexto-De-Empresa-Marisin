import type { ReactNode } from "react";
import Link from "next/link";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="dashboard-shell py-8 md:py-10">
      <header className="rounded-3xl border border-slate-200 bg-[var(--panel)] p-6 shadow-sm md:p-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG estático de la marca */}
        <img src="/images/trackflow-logo.svg" alt="TrackFlow" width={150} height={40} className="mb-5 h-10 w-auto" />
        <p className="text-xs font-semibold tracking-[0.18em] text-cyan-700 uppercase">TrackFlow Internal Console</p>
        <h1
          className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl"
        >
          Backoffice de Operaciones y Talento
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 md:text-base">
          Vista unificada para coordinacion interna entre operaciones logisticas, experiencia del cliente y seguimiento del pipeline de talento.
        </p>
        <nav className="mt-5 flex flex-wrap gap-2 text-sm" aria-label="Navegacion principal">
          <Link href="/" className="rounded-lg border border-slate-200 px-3 py-2 text-slate-800 hover:border-cyan-600">Inicio</Link>
          <Link href="/incidents" className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-cyan-800 hover:bg-cyan-100">Incidencias</Link>
        </nav>
      </header>
      <div className="mt-6 space-y-6">{children}</div>
    </div>
  );
}
