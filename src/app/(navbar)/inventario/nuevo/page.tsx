import EquipoForm from "../../../../features/equipos/components/EquipoForm";
import { crearEquipo } from "../actions";

export default function NuevoEquipoPage() {
  return (
    <div className="p-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-slate-900">Agregar Equipo</h1>
      </div>

      <EquipoForm action={crearEquipo} submitLabel="Guardar equipo" />
    </div>
  );
}