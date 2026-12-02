"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { track } from "@/lib/telemetry";

type NavLink = { href: string; label: string };

const SECTIONS: { title: string; links: NavLink[] }[] = [
  {
    title: "Inventario",
    links: [
      { href: "/inventory/products", label: "Productos" },
      { href: "/inventory/orders", label: "Historial" },
      { href: "/inventory/orders/inbound", label: "Registrar entrada" },
      { href: "/inventory/orders/outbound", label: "Registrar salida" },
      { href: "/inventory/counts", label: "Conteo físico" },
    ],
  },
  {
    title: "Análisis",
    links: [{ href: "/reporting", label: "Reporte semanal" }],
  },
  {
    title: "IA y soporte",
    links: [
      { href: "/knowledge", label: "Asistente comercial" },
      { href: "/rfp", label: "RFPs" },
      { href: "/support-chat", label: "Chat de soporte" },
    ],
  },
];

export default function BackofficeNav() {
  const pathname = usePathname();
  const router = useRouter();

  // En el login y en la portada (que redirige al login) no se muestra el menú
  if (pathname === "/login" || pathname === "/") return null;

  function handleLogout() {
    try {
      const loginAt = Number(sessionStorage.getItem("tf_telemetry_login_at"));
      const now = Date.now();
      if (Number.isSafeInteger(loginAt) && loginAt > 0 && loginAt <= now) {
        track("user_logged_out", { session_duration_ms: now - loginAt });
      }
      sessionStorage.removeItem("tf_telemetry_login_at");
    } catch {
      // Storage restrictions must not prevent logout.
    }
    localStorage.removeItem("access_token");
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <aside className="flex flex-col bg-gray-900 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">
      <Link
        href="/inventory/products"
        className="block px-5 pt-6 pb-2"
        aria-label="TrackFlow Backoffice, ir a Productos"
      >
        <img src="/images/trackflow-logo-white.svg" alt="TrackFlow" className="h-10 w-auto" />
        <span className="mt-1 block text-xs font-medium tracking-wide text-gray-300">
          Backoffice de operaciones
        </span>
      </Link>

      <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto px-3 py-4">
        {SECTIONS.map((section) => (
          <div key={section.title} className="mb-4">
            <p className="px-3 pb-1 text-xs font-semibold tracking-wider text-gray-400 uppercase">
              {section.title}
            </p>
            <ul className="flex flex-wrap gap-1 text-sm md:block md:space-y-1">
              {section.links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-md px-3 py-2 transition-colors ${
                        isActive
                          ? "bg-blue-600 font-medium text-white"
                          : "text-gray-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full rounded-md px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:bg-white/10 hover:text-white"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
