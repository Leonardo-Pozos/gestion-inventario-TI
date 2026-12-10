import { createClient } from "@/lib/supabase/server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";
import { Equipo } from "@/types/equipo";
import EquipoActions from "../components/EquipoActions";

const statusStyles: Record<string, string> = {
  asignado: "bg-green-100 text-green-700 hover:bg-green-100",
  disponible: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  mantenimiento: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  baja: "bg-red-100 text-red-700 hover:bg-red-100",
};

const columns = [
  "Fecha de Registro",
  "Tipo",
  "N° Serie",
  "Marca",
  "Modelo",
  "Estado",
  "Asignado a",
  "Área",
  "Accesorios",
  "Fecha de Actualización",
  "Comentario",
  "Acciones",
];

function formatFecha(fecha: string | null) {
  if (!fecha) return "-";

  return new Date(fecha).toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getStatusBadgeClass(status?: string | null) {
  return (
    statusStyles[status?.toLowerCase() ?? ""] ?? "bg-slate-100 text-slate-600"
  );
}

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
          <p className="text-sm text-slate-500">
            {equipos?.length ?? 0} equipos registrados
          </p>
        </div>
      </div>

      {equipos?.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16 px-4 text-center">
          <p className="text-sm text-slate-500">
            No hay equipos registrados todavía.
          </p>
        </div>
      ) : (
        <>
          {/* Vista de tarjetas para celular (< md) */}
          <div className="flex flex-col gap-3 md:hidden">
            {equipos?.map((equipo) => (
              <div
                key={equipo.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                {/* Encabezado de la tarjeta: Tipo, Marca/Modelo y Estado */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-950">
                      {equipo.type}
                    </span>
                    <h2 className="truncate text-base font-semibold text-slate-900">
                      {equipo.brand} {equipo.model}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      S/N: {equipo.serial_number}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`shrink-0 ${getStatusBadgeClass(equipo.status)}`}
                  >
                    {equipo.status}
                  </Badge>
                </div>

                {/* Detalles clave */}
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                  <div>
                    <dt className="text-slate-400">Asignado a</dt>
                    <dd className="truncate font-medium text-slate-700">
                      {equipo.assigned_to ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Área</dt>
                    <dd className="truncate font-medium text-slate-700">
                      {equipo.area ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Accesorios</dt>
                    <dd className="truncate text-slate-700">
                      {equipo.accessories ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Registro</dt>
                    <dd className="text-slate-700">
                      {formatFecha(equipo.created_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Actualización</dt>
                    <dd className="text-slate-700">
                      {formatFecha(equipo.updated_at)}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-400">Comentario</dt>
                    <dd className="line-clamp-2 text-slate-700">
                      {equipo.comment ?? "—"}
                    </dd>
                  </div>
                </dl>

                {/* Acciones */}
                <div className="mt-3 flex items-center justify-end border-t border-slate-100 pt-2.5">
                  <EquipoActions id={equipo.id} />
                </div>
              </div>
            ))}
          </div>

          {/* Vista de tabla para escritorio (>= md) */}
          <div className="hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-blue-950 hover:bg-blue-900">
                    {columns.map((col) => (
                      <TableHead
                        key={col}
                        className="whitespace-nowrap text-center text-xs font-semibold uppercase tracking-wide text-white"
                      >
                        {col}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {equipos?.map((equipo) => (
                    <TableRow
                      key={equipo.id}
                      className="text-center hover:bg-slate-50"
                    >
                      <TableCell className="whitespace-nowrap text-slate-600">
                        {formatFecha(equipo.created_at)}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {equipo.type}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-slate-600">
                        {equipo.serial_number}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {equipo.brand}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {equipo.model}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={getStatusBadgeClass(equipo.status)}
                        >
                          {equipo.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {equipo.assigned_to ?? "—"}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {equipo.area ?? "—"}
                      </TableCell>
                      <TableCell className="max-w-[160px] truncate text-slate-600">
                        {equipo.accessories ?? "—"}
                      </TableCell>
                      <TableCell className="max-w-[160px] truncate text-slate-600">
                        {formatFecha(equipo.updated_at)}
                      </TableCell>
                      <TableCell className="max-w-[160px] truncate text-slate-600">
                        {equipo.comment ?? "—"}
                      </TableCell>
                      <TableCell>
                        <EquipoActions id={equipo.id} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}