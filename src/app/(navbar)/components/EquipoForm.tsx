"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Equipo } from "@/types/equipo";
import SubmitButton from "./SubmitButton";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type EquipoFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: Partial<Equipo>;
  submitLabel: string;
};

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

export default function EquipoForm({
  action,
  defaultValues,
  submitLabel,
}: EquipoFormProps) {
  const [status, setStatus] = useState(defaultValues?.status ?? "Disponible");

  const isAsignado = status === "Asignado";
  const isBaja = status === "Baja";

  return (
    <div className="max-w-2xl">
      <div className="mb-6 border-b border-slate-200 pb-4">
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
          <Select name="type" required defaultValue={defaultValues?.type}>
            <SelectTrigger id="type" className="w-full bg-white">
              <SelectValue placeholder="Selecciona un tipo" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50 shadow-lg">
              <SelectItem value="Laptop">Laptop</SelectItem>
              <SelectItem value="PC">PC</SelectItem>
              <SelectItem value="Monitor">Monitor</SelectItem>
              <SelectItem value="Impresora">Impresora</SelectItem>
              <SelectItem value="Otro">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Estado *</Label>
          <Select
            name="status"
            required
            value={status}
            onValueChange={(value) => {
              if (value !== null) {
                setStatus(value);
              }
            }}
          >            <SelectTrigger id="status" className="w-full bg-white">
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="assigned_to">
              Asignado a {isAsignado && "*"}
            </Label>
            <Input
              id="assigned_to"
              name="assigned_to"
              defaultValue={defaultValues?.assigned_to ?? ""}
              onInput={preventBlankValue}
              required={isAsignado}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="area">
              Área {isAsignado && "*"}
            </Label>
            <Input
              id="area"
              name="area"
              defaultValue={defaultValues?.area ?? ""}
              onInput={preventBlankValue}
              required={isAsignado}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accessories">Accesorios</Label>
          <Input
            id="accessories"
            name="accessories"
            defaultValue={defaultValues?.accessories ?? ""}
            onInput={preventBlankValue}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="comment">
            {isBaja ? "Motivo *" : "Comentario"}
          </Label>
          <Textarea
            id="comment"
            name="comment"
            defaultValue={defaultValues?.comment ?? ""}
            onInput={preventBlankValue}
            required={isBaja}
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