import Link from "next/link";

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r bg-gray-50 p-4">
        <h2 className="mb-6 text-lg font-bold">Inventario</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/equipos" className="rounded p-2 hover:bg-gray-200">
            Equipos
          </Link>
          <Link href="/equipos/nuevo" className="rounded p-2 hover:bg-gray-200">
            Agregar equipo
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}