import { createClient } from "@/lib/supabase/server";
import { Equipo } from "@/types/equipo";
import { actualizarEquipo } from "../../actions";
import { notFound } from "next/navigation";
import EquipoForm from "@/features/equipos/components/EquipoForm";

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
    return notFound();
  }

  const actualizarConId = actualizarEquipo.bind(null, equipo.id);

  return (
    <div className="p-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Editar Equipo</h1>
        <p className="text-sm text-slate-500">
          N° de serie: {equipo.serial_number}
        </p>
      </div>

      <EquipoForm
        action={actualizarConId}
        defaultValues={equipo}
        submitLabel="Guardar cambios"
      />
    </div>
  );
}