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

export default async function EquiposPage() {
  const supabase = await createClient();

  const { data: equipos, error } = await supabase
    .from("equipos")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Equipo[]>();

  if (error) {
    return (
      <div className="p-6">
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-medium">Error al cargar equipos</p>
            <p className="mt-0.5 text-red-600">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Inventario de Equipos
          </h1>
          <p className="text-sm text-slate-500">
            {equipos?.length ?? 0} equipos registrados
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-950 hover:bg-blue-900">
                {columns.map((col) => (
                  <TableHead
                    key={col}
                    className="text-center whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-white"
                  >
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipos?.map((equipo) => (
                <TableRow key={equipo.id} className="text-center hover:bg-slate-50">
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
                      className={
                        statusStyles[equipo.status?.toLowerCase()] ??
                        "bg-slate-100 text-slate-600"
                      }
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

      {equipos?.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 py-16 text-center">
          <p className="text-sm text-slate-500">
            No hay equipos registrados todavía.
          </p>
        </div>
      )}
    </div>
  );
}