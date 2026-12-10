import Link from "next/link";
import LogoutButton from "./components/LogoutButton";

export default function NavbarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col justify-between border-r bg-gray-50 p-4">
        <div>
          <h2 className="mb-6 text-lg font-bold">Inventario</h2>
          <nav className="flex flex-col gap-2">
            <Link href="/inventario" className="rounded p-2 hover:bg-gray-200">
              Equipos
            </Link>
            <Link
              href="/inventario/nuevo"
              className="rounded p-2 hover:bg-gray-200"
            >
              Agregar equipo
            </Link>
          </nav>
        </div>

        <LogoutButton />
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}