import { createClient } from "@/lib/supabase/server";
import { Equipo } from "@/types/equipo";
import { actualizarEquipo } from "../../actions";
import { notFound } from "next/navigation";

export default async function EditarEquipoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: equipo, error } = await supabase
    .from("equipos")
    .select("*")
    .eq("id", id)
    .single<Equipo>();

  if (error || !equipo) {
    notFound();
  }

  // Bind: "precargamos" el id en la función para que el form
  // solo necesite pasar el formData al enviarse
  const actualizarConId = actualizarEquipo.bind(null, equipo.id);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Editar Equipo</h1>

      <form action={actualizarConId} className="max-w-lg space-y-4">
        <div>
          <label className="block text-sm font-medium">N° Serie</label>
          <input
            name="serial_number"
            defaultValue={equipo.serial_number}
            required
            className="mt-1 w-full rounded border p-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Marca</label>
            <input
              name="brand"
              defaultValue={equipo.brand}
              required
              className="mt-1 w-full rounded border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Modelo</label>
            <input
              name="model"
              defaultValue={equipo.model}
              required
              className="mt-1 w-full rounded border p-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Tipo</label>
          <select
            name="type"
            defaultValue={equipo.type}
            required
            className="mt-1 w-full rounded border p-2"
          >
            <option value="Laptop">Laptop</option>
            <option value="Desktop">Desktop</option>
            <option value="Monitor">Monitor</option>
            <option value="Impresora">Impresora</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Área</label>
            <input
              name="area"
              defaultValue={equipo.area ?? ""}
              className="mt-1 w-full rounded border p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Asignado a</label>
            <input
              name="assigned_to"
              defaultValue={equipo.assigned_to ?? ""}
              className="mt-1 w-full rounded border p-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Estado</label>
          <select
            name="status"
            defaultValue={equipo.status}
            required
            className="mt-1 w-full rounded border p-2"
          >
            <option value="Disponible">Disponible</option>
            <option value="Asignado">Asignado</option>
            <option value="Mantenimiento">Mantenimiento</option>
            <option value="Baja">Baja</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Accesorios</label>
          <input
            name="accessories"
            defaultValue={equipo.accessories ?? ""}
            className="mt-1 w-full rounded border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Comentario</label>
          <textarea
            name="comment"
            defaultValue={equipo.comment ?? ""}
            className="mt-1 w-full rounded border p-2"
          />
        </div>

        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white"
        >
          Guardar cambios
        </button>
      </form>
    </div>
  );
}