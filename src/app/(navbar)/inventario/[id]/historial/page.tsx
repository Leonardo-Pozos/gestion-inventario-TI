import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";

type HistorialRow = {
  id: string;
  assigned_to: string;
  area: string | null;
  accessories: string | null;
  assigned_at: string;
  unassigned_at: string | null;
};

function formatearFecha(fecha: string | null) {
  if (!fecha) return "—";
  return new Date(fecha).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function HistorialEquipoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: equipo, error: equipoError } = await supabase
    .from("equipos")
    .select("serial_number, brand, model")
    .eq("id", id)
    .single();

  if (equipoError || !equipo) {
    notFound();
  }

  const { data: historial, error: historialError } = await supabase
    .from("equipos_historial")
    .select("*")
    .eq("equipo_id", id)
    .order("assigned_at", { ascending: false })
    .returns<HistorialRow[]>();

  if (historialError) {
    throw new Error(historialError.message);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Historial de uso
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {equipo.brand} {equipo.model} — N° Serie: {equipo.serial_number}
          </p>
        </div>
        <Link
          href="/inventario"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Volver al inventario
        </Link>
      </div>

      {!historial || historial.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
          Este equipo aún no tiene historial de asignaciones.
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Asignado a
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Área
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Accesorios
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Desde
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Hasta
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {historial.map((registro) => {
                const esActual = registro.unassigned_at === null;
                return (
                  <tr key={registro.id}>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">
                      {registro.assigned_to}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {registro.area ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {registro.accessories || "—"}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {formatearFecha(registro.assigned_at)}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">
                      {formatearFecha(registro.unassigned_at)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {esActual ? (
                        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                          Uso actual
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                          Finalizado
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}