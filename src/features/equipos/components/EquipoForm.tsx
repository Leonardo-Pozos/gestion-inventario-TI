"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Equipo } from "@/types/equipo";
import SubmitButton from "../../../components/shared/SubmitButton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { parseAccesorios } from "@/lib/validations/equipo";

type EquipoFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: Partial<Equipo>;
  submitLabel: string;
};

const ACCESORIOS_OPCIONES = ["Mouse", "Teclado", "Cargador"];
const TIPOS_SIN_ACCESORIOS = ["Monitor", "Impresora"];
const TIPOS_CON_IP = ["PC", "Impresora"];

function preventBlankValue(
  e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>
) {
  const target = e.currentTarget;
  if (target.value !== "" && target.value.trim() === "") {
    target.setCustomValidity("Este campo no puede contener solo espacios en blanco");
  } else {
    target.setCustomValidity("");
  }
}

function validarFormatoIP(
  e: React.FormEvent<HTMLInputElement>
) {
  const target = e.currentTarget;
  const ipv4Regex =
    /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/;

  if (target.value !== "" && !ipv4Regex.test(target.value.trim())) {
    target.setCustomValidity("Ingresa una dirección IP válida (ej. 192.168.1.10)");
  } else {
    target.setCustomValidity("");
  }
}

export default function EquipoForm({
  action,
  defaultValues,
  submitLabel,
}: EquipoFormProps) {
  const [tipo, setTipo] = useState(defaultValues?.type ?? "");
  const [status, setStatus] = useState(defaultValues?.status ?? "Disponible");
  const [accesorios, setAccesorios] = useState<string[]>(
    parseAccesorios(defaultValues?.accessories)
  );

  const isAsignado = status === "Asignado";
  const isMantenimiento = status === "Mantenimiento";
  const isBaja = status === "Baja";
  const accesoriosBloqueados = TIPOS_SIN_ACCESORIOS.includes(tipo);
  const isEditing = Boolean(defaultValues);
  const comentarioObligatorio = isMantenimiento || isBaja;
  const mostrarIP = TIPOS_CON_IP.includes(tipo);
  const comentarioLabel = isBaja
    ? "Motivo"
    : isMantenimiento
      ? "Descripción"
      : "Comentario";

  function handleTipoChange(value: string | null) {
    if (!value) return;
    setTipo(value);

    // Si el nuevo tipo no admite accesorios, limpiamos lo ya seleccionado
    if (TIPOS_SIN_ACCESORIOS.includes(value)) {
      setAccesorios([]);
    }
  }

  function handleStatusChange(value: string | null) {
    if (value) {
      setStatus(value);
    }
  }

  function toggleAccesorio(opcion: string, checked: boolean) {
    setAccesorios((prev) =>
      checked ? [...prev, opcion] : prev.filter((a) => a !== opcion)
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Datos del equipo
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Los campos marcados con * son obligatorios
        </p>
      </div>

      <form action={action} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="serial_number">N° Serie *</Label>
          <Input
            id="serial_number"
            name="serial_number"
            defaultValue={defaultValues?.serial_number}
            onInput={preventBlankValue}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="brand">Marca *</Label>
            <Input
              id="brand"
              name="brand"
              defaultValue={defaultValues?.brand}
              onInput={preventBlankValue}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">Modelo *</Label>
            <Input
              id="model"
              name="model"
              defaultValue={defaultValues?.model}
              onInput={preventBlankValue}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Tipo *</Label>
          <Select
            required
            value={tipo}
            onValueChange={isEditing ? undefined : handleTipoChange}
          >
            <SelectTrigger
              id="type"
              className="w-full bg-white disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isEditing}
            >
              <SelectValue placeholder="Selecciona un tipo" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50 shadow-lg">
              <SelectItem value="Laptop">Laptop</SelectItem>
              <SelectItem value="PC">PC</SelectItem>
              <SelectItem value="Monitor">Monitor</SelectItem>
              <SelectItem value="Impresora">Impresora</SelectItem>
            </SelectContent>
          </Select>

          <input type="hidden" name="type" value={tipo} />

          {isEditing && (
            <p className="text-xs text-slate-400">
              El tipo no se puede modificar una vez creado el equipo.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Estado *</Label>
          <Select
            name="status"
            required
            value={status}
            onValueChange={handleStatusChange}
          >
            <SelectTrigger id="status" className="w-full bg-white">
              <SelectValue placeholder="Selecciona un estado" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50 shadow-lg">
              <SelectItem value="Disponible">Disponible</SelectItem>
              <SelectItem value="Asignado">Asignado</SelectItem>
              <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
              <SelectItem value="Baja">Baja</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isAsignado && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="assigned_to">Asignado a *</Label>
              <Input
                id="assigned_to"
                name="assigned_to"
                defaultValue={defaultValues?.assigned_to ?? ""}
                onInput={preventBlankValue}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">Área *</Label>
              <Input
                id="area"
                name="area"
                defaultValue={defaultValues?.area ?? ""}
                onInput={preventBlankValue}
                required
              />
            </div>
          </div>
        )}

        {mostrarIP && (
          <div className="space-y-2">
            <Label htmlFor="ip_address">Dirección IP</Label>
            <Input
              id="ip_address"
              name="ip_address"
              placeholder="192.168.1.10"
              defaultValue={defaultValues?.ip_address ?? ""}
              onInput={validarFormatoIP}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label>Accesorios</Label>
          <div className="flex flex-wrap gap-4 rounded-md border border-slate-200 bg-white px-3 py-3">
            {ACCESORIOS_OPCIONES.map((opcion) => (
              <div key={opcion} className="flex items-center gap-2">
                <Checkbox
                  id={`accessory-${opcion}`}
                  checked={accesorios.includes(opcion)}
                  disabled={accesoriosBloqueados}
                  onCheckedChange={(checked) =>
                    toggleAccesorio(opcion, checked === true)
                  }
                />
                <Label
                  htmlFor={`accessory-${opcion}`}
                  className={
                    accesoriosBloqueados
                      ? "font-normal text-slate-400"
                      : "font-normal text-slate-700"
                  }
                >
                  {opcion}
                </Label>
              </div>
            ))}
          </div>
          <input type="hidden" name="accessories" value={accesorios.join(", ")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="comment">
            {comentarioLabel} {comentarioObligatorio && "*"}
          </Label>
          <Textarea
            id="comment"
            name="comment"
            defaultValue={defaultValues?.comment ?? ""}
            onInput={preventBlankValue}
            required={comentarioObligatorio}
            placeholder={isBaja ? "Indica el motivo de la baja" : undefined}
            rows={3}
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
          <Button
            variant="destructive"
            className="bg-red-700 text-white hover:bg-red-800"
          >
            <Link href="/inventario">Cancelar</Link>
          </Button>
          <SubmitButton label={submitLabel} />
        </div>
      </form>
    </div>
  );
}