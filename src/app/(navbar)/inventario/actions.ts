"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { parseEquipoFormData, validarEquipo } from "@/lib/validations/equipo";

export async function crearEquipo(formData: FormData) {
  const data = parseEquipoFormData(formData);

  const errorValidacion = validarEquipo(data);
  if (errorValidacion) {
    throw new Error(errorValidacion);
  }

  const supabase = await createClient();

  const { error } = await supabase.from("equipos").insert(data);

  if (error) {
    throw new Error(error.message);
  }

  redirect("/inventario");
}

export async function eliminarEquipo(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("equipos").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/inventario");
}

export async function actualizarEquipo(id: string, formData: FormData) {
  const data = parseEquipoFormData(formData);

  const errorValidacion = validarEquipo(data);
  if (errorValidacion) {
    throw new Error(errorValidacion);
  }

  const supabase = await createClient();

  const { type, ...datosActualizables } = data;

  const { error } = await supabase
    .from("equipos")
    .update({ ...datosActualizables, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/inventario");
  redirect("/inventario");
}