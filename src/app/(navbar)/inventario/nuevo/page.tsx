import EquipoForm from "../../components/EquipoForm";
import { crearEquipo } from "../actions";

export default function NuevoEquipoPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Agregar Equipo</h1>
        <p className="text-sm text-slate-500">
          Registra un nuevo equipo en el inventario
        </p>
      </div>

      <EquipoForm action={crearEquipo} submitLabel="Guardar equipo" />
    </div>
  );
}