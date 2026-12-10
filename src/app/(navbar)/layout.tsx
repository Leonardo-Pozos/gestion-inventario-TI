"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, PlusCircle, Boxes, ChevronLeft } from "lucide-react";
import LogoutButton from "./components/LogoutButton";

const links = [
  { href: "/inventario", label: "Equipos", icon: LayoutGrid },
  { href: "/inventario/nuevo", label: "Agregar equipo", icon: PlusCircle },
];

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Botón flotante, visible solo cuando el sidebar está oculto */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed left-3 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-950 text-white shadow-md transition hover:bg-blue-900"
        >
          <Boxes className="h-4 w-4" />
        </button>
      )}

      <aside
        className={`sticky top-0 flex h-screen flex-col justify-between overflow-hidden border-r border-slate-200 bg-white transition-all duration-300 ease-in-out ${
          open ? "w-60 p-4" : "w-0 p-0 border-r-0"
        }`}
      >
        <div className="w-56 shrink-0">
          <div className="mb-6 flex items-center justify-between px-2">
            <button
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-950 text-white transition hover:bg-slate-800">
                <Boxes className="h-4 w-4" />
              </div>
              <h2 className="text-base font-semibold text-slate-900">
                Inventario
              </h2>
            </button>
            <ChevronLeft className="h-4 w-4 text-slate-400" />
          </div>

          <nav className="flex flex-col gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-blue-950 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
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

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}