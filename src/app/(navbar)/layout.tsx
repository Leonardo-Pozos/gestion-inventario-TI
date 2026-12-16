"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  PlusCircle,
  Boxes,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";
import LogoutButton from "../../components/shared/LogoutButton";

const links = [
  { href: "/inventario", label: "Equipos", icon: LayoutGrid },
  { href: "/inventario/nuevo", label: "Agregar equipo", icon: PlusCircle },
];

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Cierra el menú móvil automáticamente al cambiar de ruta
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      {/* Barra superior exclusiva para celular */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-950 text-white">
            <Boxes className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold text-slate-900">
            Inventario TI
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Fondo oscuro (backdrop) en celular cuando el menú está abierto */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs transition-opacity md:hidden"
        />
      )}

      {/* Botón flotante en escritorio cuando el sidebar está colapsado */}
      {!desktopOpen && (
        <button
          onClick={() => setDesktopOpen(true)}
          aria-label="Expandir menú"
          className="fixed left-3 top-4 z-20 hidden h-9 w-9 items-center justify-center rounded-lg bg-blue-950 text-white shadow-md transition hover:bg-blue-900 md:flex"
        >
          <Boxes className="h-4 w-4" />
        </button>
      )}

      {/* Sidebar: Drawer fijo en celular / Sticky colapsable en escritorio */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh flex-col justify-between overflow-hidden border-r border-slate-200 bg-white transition-all duration-300 ease-in-out md:sticky md:top-0 md:z-auto md:h-screen ${
          mobileOpen ? "w-64 p-4 translate-x-0" : "-translate-x-full w-64 p-4"
        } md:translate-x-0 ${
          desktopOpen ? "md:w-60 md:p-4" : "md:w-0 md:border-r-0 md:p-0"
        }`}
      >
        <div className="w-56 shrink-0">
          {/* Encabezado para celular */}
          <div className="mb-6 flex items-center justify-between px-2 md:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-950 text-white">
                <Boxes className="h-4 w-4" />
              </div>
              <h2 className="text-base font-semibold text-slate-900">
                Inventario TI
              </h2>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Encabezado para escritorio */}
          <div className="mb-6 hidden items-center justify-between px-2 md:flex">
            <button
              onClick={() => setDesktopOpen(false)}
              className="flex w-full items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-950 text-white transition hover:bg-slate-800">
                  <Boxes className="h-4 w-4" />
                </div>
                <h2 className="text-base font-semibold text-slate-900">
                  Inventario TI
                </h2>
              </div>
              <ChevronLeft className="h-4 w-4 text-slate-400" />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition md:py-2 ${
                    active
                      ? "bg-blue-950 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="w-56 shrink-0 border-t border-slate-200 pt-3">
          <LogoutButton />
        </div>
      </aside>

      {/* Contenido principal con padding adaptado a móvil y escritorio */}
      <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}