import { formatFecha } from "@/app/utils/dateformat";
import { parseAccesorios } from "@/lib/validations/equipo";
import { Equipo } from "@/types/equipo";
import React from "react";
import { GenerarResponsivaButton } from "./GenerarResponsivaButton";

type EquipoStatus = "Disponible" | "Asignado" | "Mantenimiento" | "Baja" | string;

function getStatusBadge(status?: EquipoStatus | null) {
  switch (status) {
    case "Asignado":
      return {
        dot: "bg-emerald-500",
        classes: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
      };
    case "Disponible":
      return {
        dot: "bg-sky-500",
        classes: "bg-sky-50 text-sky-700 ring-sky-600/20",
      };
    case "Mantenimiento":
      return {
        dot: "bg-amber-500",
        classes: "bg-amber-50 text-amber-800 ring-amber-600/20",
      };
    case "Baja":
      return {
        dot: "bg-rose-500",
        classes: "bg-rose-50 text-rose-700 ring-rose-600/20",
      };
    default:
      return {
        dot: "bg-slate-400",
        classes: "bg-slate-100 text-slate-700 ring-slate-500/20",
      };
  }
}

function DetailItem({
  label,
  value,
  mono = false,
  children,
}: {
  label: string;
  value?: string | null;
  mono?: boolean;
  children?: React.ReactNode;
}) {
  const isEmpty = !value || value.trim() === "";

  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </dt>
      <dd className="mt-1.5 text-sm font-medium text-slate-900">
        {children ? (
          children
        ) : isEmpty ? (
          <span className="font-normal text-slate-400">Sin registro</span>
        ) : (
          <span className={mono ? "font-mono text-[13px] tracking-tight text-slate-800 break-all" : undefined}>
            {value}
          </span>
        )}
      </dd>
    </div>
  );
}

export function EquipoDetails({ equipo }: { equipo: Equipo }) {
  const accesorios = parseAccesorios(equipo.accessories);
  const isAsignado = equipo.status === "Asignado";
  const statusStyle = getStatusBadge(equipo.status);

  const comentarioLabel =
    equipo.status === "Baja"
      ? "Motivo de baja"
      : equipo.status === "Mantenimiento"
        ? "Descripción del mantenimiento"
        : "Comentario";

  return (
    <div className="flex max-h-[85dvh] flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
        <div>
          <p className="text-xs font-medium text-slate-500">Ficha técnica del equipo</p>
          <p className="text-sm font-semibold text-slate-900">
            {[equipo.brand, equipo.model].filter(Boolean).join(" ") || equipo.type || "Equipo"}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyle.classes}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
          {equipo.status || "Sin estado"}
        </span>
      </div>

      <div className="divide-y divide-slate-100 overflow-y-auto px-5 py-4">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pb-5 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem label="N° Serie" value={equipo.serial_number} mono />
          <DetailItem label="Tipo" value={equipo.type} />
          <DetailItem label="Marca" value={equipo.brand} />
          <DetailItem label="Modelo" value={equipo.model} />
          <DetailItem label="Fecha de Registro" value={formatFecha(equipo.created_at)} />
          <DetailItem label="Ultima Actualización" value={formatFecha(equipo.updated_at)} />
          {equipo.type == "PC" || equipo.type == "Impresora" && (
            <DetailItem label="Dirección IP">
              {equipo.ip_address ? (
                <a
                  href={`http://${equipo.ip_address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tracking-tight text-blue-600 hover:text-blue-800 hover:underline cursor-pointer break-all"
                >
                  {equipo.ip_address}
                </a>
              ) : (
                <span className="font-normal text-slate-400">Sin registro</span>
              )}
            </DetailItem>
          )}
        </dl>

        {isAsignado && (
          <div className="py-5">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Asignación actual
            </h4>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              <DetailItem label="Asignado a" value={equipo.assigned_to} />
              <DetailItem label="Área" value={equipo.area} />
            </dl>
          </div>
        )}

        <div className="space-y-4 pt-5">
          <DetailItem label="Accesorios">
            {accesorios.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5">
                {accesorios.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="font-normal text-slate-400">Sin accesorios registrados</span>
            )}
          </DetailItem>

          {equipo.comment && (
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {comentarioLabel}
              </dt>
              <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {equipo.comment}
              </dd>
            </div>
          )}          
          
          {equipo.type !== 'Impresora' && (
            <div className="p-3.5 text-center">
              <GenerarResponsivaButton equipo={equipo} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}