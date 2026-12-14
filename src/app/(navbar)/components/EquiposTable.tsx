"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Equipo } from "@/types/equipo";
import EquipoActions from "./EquipoActions";
import EquiposFilters from "./EquiposFilters";
import EquiposPagination from "./Pagination";
import Link from "next/link";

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
  "Historial"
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

export default function EquiposTable({ equipos }: { equipos: Equipo[] }) {
  const [search, setSearch] = useState("");
  const [tipo, setTipo] = useState("todos");
  const [estado, setEstado] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const tipos = useMemo(
    () => Array.from(new Set(equipos.map((e) => e.type).filter(Boolean))) as string[],
    [equipos]
  );
  const estados = useMemo(
    () => Array.from(new Set(equipos.map((e) => e.status).filter(Boolean))) as string[],
    [equipos]
  );

  const filteredEquipos = useMemo(() => {
    const term = search.trim().toLowerCase();

    return equipos.filter((equipo) => {
      const matchesSearch =
        term === "" ||
        [equipo.serial_number, equipo.brand, equipo.assigned_to, equipo.area]
          .filter(Boolean)
          .some((field) => field!.toLowerCase().includes(term));

      const matchesTipo = tipo === "todos" || equipo.type === tipo;
      const matchesEstado = estado === "todos" || equipo.status === estado;

      return matchesSearch && matchesTipo && matchesEstado;
    });
  }, [equipos, search, tipo, estado]);

  useMemo(() => {
    setCurrentPage(1);
  }, [search, tipo, estado]);

  const paginatedEquipos = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    return filteredEquipos.slice(startIdx, startIdx + pageSize);
  }, [filteredEquipos, currentPage, pageSize]);

  const hasActiveFilters = search !== "" || tipo !== "todos" || estado !== "todos";

  function handleClear() {
    setSearch("");
    setTipo("todos");
    setEstado("todos");
  }

  return (
    <>
      <EquiposFilters
        search={search}
        onSearchChange={setSearch}
        tipo={tipo}
        onTipoChange={setTipo}
        estado={estado}
        onEstadoChange={setEstado}
        tipos={tipos}
        estados={estados}
        onClear={handleClear}
        hasActiveFilters={hasActiveFilters}
      />

      <p className="mb-3 text-sm text-slate-500">
        {filteredEquipos.length} de {equipos.length} equipos
      </p>

      {filteredEquipos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white py-16 px-4 text-center">
          <p className="text-sm text-slate-500">
            No se encontraron equipos con esos filtros.
          </p>
        </div>
      ) : (
        <>
          {/* Vista de tarjetas para celular (< md) */}
          <div className="flex flex-col gap-3 md:hidden">
            {paginatedEquipos.map((equipo) => (
              <div
                key={equipo.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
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

                <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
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

                <div className="mt-1 flex items-center justify-between border-t border-slate-100 pt-2">
                  <Link
                    href={`/inventario/${equipo.id}/historial`}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Ver historial
                  </Link>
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
                  {paginatedEquipos.map((equipo) => (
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
                      <TableCell>
                        <Link
                          href={`/inventario/${equipo.id}/historial`}
                          className="text-sm font-medium text-blue-700 hover:underline"
                        >
                          Ver historial
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <EquiposPagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalItems={filteredEquipos.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        </>
      )}
    </>
  );
}