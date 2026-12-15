type EquipoData = {
  serial_number: string | null;
  brand: string | null;
  model: string | null;
  type: string | null;
  status: string | null;
  assigned_to: string | null;
  area: string | null;
  accessories: string | null;
  comment: string | null;
};

const ESTADOS_VALIDOS = ["Disponible", "Asignado", "Mantenimiento", "Baja"];
const TIPOS_VALIDOS = ["Laptop", "PC", "Monitor", "Impresora"];

// Convierte "" o "   " en null; recorta espacios en el resto
function limpiar(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

export function parseEquipoFormData(formData: FormData): EquipoData {
  return {
    serial_number: limpiar(formData.get("serial_number")),
    brand: limpiar(formData.get("brand")),
    model: limpiar(formData.get("model")),
    type: limpiar(formData.get("type")),
    status: limpiar(formData.get("status")),
    assigned_to: limpiar(formData.get("assigned_to")),
    area: limpiar(formData.get("area")),
    accessories: limpiar(formData.get("accessories")),
    comment: limpiar(formData.get("comment")),
  };
}

export function validarEquipo(data: EquipoData): string | null {
  if (!data.serial_number) return "El número de serie es obligatorio";
  if (!data.brand) return "La marca es obligatoria";
  if (!data.model) return "El modelo es obligatorio";

  if (!data.type || !TIPOS_VALIDOS.includes(data.type)) {
    return "Selecciona un tipo válido";
  }

  if (!data.status || !ESTADOS_VALIDOS.includes(data.status)) {
    return "Selecciona un estado válido";
  }

  if (data.status === "Asignado") {
    if (!data.assigned_to) return "El campo 'Asignado a' es obligatorio cuando el estado es Asignado";
    if (!data.area) return "El campo 'Área' es obligatorio cuando el estado es Asignado";
  }

  if ((data.status === "Mantenimiento" || data.status === "Baja") && !data.comment) {
    return data.status === "Baja"
      ? "El motivo es obligatorio cuando el estado es Baja"
      : "La descripción es obligatoria cuando el estado es Mantenimiento";
  }

  if (
    (data.type === "Monitor" || data.type === "Impresora") &&
    data.accessories
  ) {
    return `Los equipos de tipo ${data.type} no admiten accesorios`;
  }

  return null; // null = sin errores
}

export function parseAccesorios(value?: string | null): string[] {
  if (!value) return [];
  return value.split(",").map((v) => v.trim()).filter(Boolean);
}