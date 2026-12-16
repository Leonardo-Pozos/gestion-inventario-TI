import { createClient } from "@/lib/supabase/server";
import { AlertCircle } from "lucide-react";
import { Equipo } from "@/types/equipo";
import EquiposTable from "../../../features/equipos/components/EquiposTable";

export default async function EquiposPage() {
  const supabase = await createClient();

  const { data: equipos, error } = await supabase
    .from("equipos")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Equipo[]>();

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">Error al cargar equipos</p>
            <p className="mt-0.5 text-red-600">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Inventario de Equipos
          </h1>
        </div>
      </div>

      {equipos?.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16 px-4 text-center">
          <p className="text-sm text-slate-500">
            No hay equipos registrados todavía.
          </p>
        </div>
      ) : (
        <EquiposTable equipos={equipos ?? []} />
      )}
    </div>
  );
}