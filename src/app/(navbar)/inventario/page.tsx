import { Equipo } from "@/types/equipo";
import { createClient } from "@/lib/supabase/client";
import EquipoActions from "../components/EquipoActions";

export default async function EquiposPage() {
  const supabase = await createClient();

  const { data: equipos, error } = await supabase
    .from("equipos")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Equipo[]>();

  if (error) {
    return (
      <div className="p-6 text-red-600">
        Error al cargar equipos: {error.message}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Inventario de Equipos</h1>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">ID</th>
            <th className="border p-2 text-left">Fecha de Registro</th>
            <th className="border p-2 text-left">Tipo</th>
            <th className="border p-2 text-left">N° Serie</th>
            <th className="border p-2 text-left">Marca</th>
            <th className="border p-2 text-left">Modelo</th>
            <th className="border p-2 text-left">Estado</th>
            <th className="border p-2 text-left">Asignado a</th>
            <th className="border p-2 text-left">Área</th>
            <th className="border p-2 text-left">Accesorios</th>
            <th className="border p-2 text-left">Comentario</th>
            <th className="border p-2 text-left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {equipos?.map((equipo) => (
            <tr key={equipo.id}>
              <td className="border p-2">{equipo.id}</td>
              <td className="border p-2">{equipo.created_at}</td>
              <td className="border p-2">{equipo.type}</td>
              <td className="border p-2">{equipo.serial_number}</td>
              <td className="border p-2">{equipo.brand}</td>
              <td className="border p-2">{equipo.model}</td>
              <td className="border p-2">{equipo.status}</td>
              <td className="border p-2">{equipo.assigned_to ?? "—"}</td>
              <td className="border p-2">{equipo.area ?? "—"}</td>
              <td className="border p-2">{equipo.accessories ?? "—"}</td>
              <td className="border p-2">{equipo.comment ?? "—"}</td>
              <td className="border p-2">
                <EquipoActions id={equipo.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};