import { formatFecha } from "@/app/utils/dateformat";
import { parseAccesorios } from "@/lib/validations/equipo";
import { Equipo } from "@/types/equipo";

function DetailItem({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-900">{value || "—"}</dd>
    </div>
  );
}

export function EquipoDetails({ equipo }: { equipo: Equipo }) {
  const accesorios = parseAccesorios(equipo.accessories);
  const isAsignado = equipo.status === "Asignado";
  const comentarioLabel =
    equipo.status === "Baja"
      ? "Motivo"
      : equipo.status === "Mantenimiento"
      ? "Descripción"
      : "Comentario";

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <DetailItem label="Fecha de Registro" value={formatFecha(equipo.created_at)} />
      <DetailItem label="N° Serie" value={equipo.serial_number} />
      <DetailItem label="Tipo" value={equipo.type} />
      <DetailItem label="Marca" value={equipo.brand} />
      <DetailItem label="Modelo" value={equipo.model} />
      <DetailItem label="Estado" value={equipo.status} />
      <DetailItem label="Fecha de Actualización" value={formatFecha(equipo.updated_at)} />

      {isAsignado && (
        <>
          <DetailItem label="Asignado a" value={equipo.assigned_to} />
          <DetailItem label="Área" value={equipo.area} />
        </>
      )}

      <div className="sm:col-span-2">
        <DetailItem
          label="Accesorios"
          value={accesorios.length ? accesorios.join(", ") : undefined}
        />
      </div>

      {equipo.comment && (
        <div className="sm:col-span-2">
          <DetailItem label={comentarioLabel} value={equipo.comment} />
        </div>
      )}
    </dl>
  );
}