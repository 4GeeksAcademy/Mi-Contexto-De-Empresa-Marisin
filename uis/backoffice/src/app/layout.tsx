import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import BackofficeNav from "../components/BackofficeNav";
import TelemetryProvider from "../components/TelemetryProvider";

export const metadata: Metadata = {
  title: "TrackFlow Backoffice | Operaciones e Inventario",
  description:
    "Panel interno de TrackFlow para gestionar inventario y órdenes de entrada y salida.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <TelemetryProvider>
          {/* Menú lateral azul marino a la izquierda y contenido a la derecha */}
          <div className="min-h-screen md:flex">
            <BackofficeNav />
            <div className="min-w-0 flex-1 bg-gray-50">{children}</div>
          </div>
        </TelemetryProvider>
      </body>
    </html>
  );
}