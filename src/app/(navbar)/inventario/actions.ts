"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function crearEquipo(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("equipos").insert({
    serial_number: formData.get("serial_number") as string,
    brand: formData.get("brand") as string,
    model: formData.get("model") as string,
    type: formData.get("type") as string,
    assigned_to: (formData.get("assigned_to") as string) || null,
    area: (formData.get("area") as string) || null,
    accessories: (formData.get("accessories") as string) || null,
    status: formData.get("status") as string,
    comment: (formData.get("comment") as string) || null,
  });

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

  // Refresca los datos de la página de equipos sin recargar todo
  revalidatePath("/inventario");
}

export async function actualizarEquipo(id: string, formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("equipos")
    .update({
      serial_number: formData.get("serial_number") as string,
      brand: formData.get("brand") as string,
      model: formData.get("model") as string,
      type: formData.get("type") as string,
      assigned_to: (formData.get("assigned_to") as string) || null,
      area: (formData.get("area") as string) || null,
      accessories: (formData.get("accessories") as string) || null,
      status: formData.get("status") as string,
      comment: (formData.get("comment") as string) || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/inventario");
  redirect("/inventario");
}