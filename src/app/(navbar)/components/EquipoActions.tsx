"use client";

import Link from "next/link";
import { useTransition } from "react";
import { eliminarEquipo } from "../inventario/actions";

export default function EquipoActions({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmado = confirm("¿Seguro que quieres eliminar este equipo?");
    if (!confirmado) return;

    startTransition(() => {
      eliminarEquipo(id);
    });
  };

  return (
    <div className="flex gap-2">
      <Link
        href={`/inventario/${id}/editar`}
        className="rounded border px-2 py-1 text-sm hover:bg-gray-100"
      >
        Editar
      </Link>
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="rounded border border-red-300 px-2 py-1 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
      >
        {isPending ? "Eliminando..." : "Eliminar"}
      </button>
    </div>
  );
}