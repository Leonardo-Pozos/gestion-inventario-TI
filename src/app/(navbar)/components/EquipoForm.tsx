import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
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

export default function EquipoForm({
  action,
  defaultValues,
  submitLabel,
}: EquipoFormProps) {
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle className="text-base">Datos del equipo</CardTitle>
        <CardDescription>
          Los campos marcados con * son obligatorios
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="serial_number">N° Serie *</Label>
            <Input
              id="serial_number"
              name="serial_number"
              defaultValue={defaultValues?.serial_number}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="brand">Marca *</Label>
              <Input
                id="brand"
                name="brand"
                defaultValue={defaultValues?.brand}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model">Modelo *</Label>
              <Input
                id="model"
                name="model"
                defaultValue={defaultValues?.model}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo *</Label>
            <Select name="type" required defaultValue={defaultValues?.type}>
              <SelectTrigger id="type" className="w-full">
                <SelectValue placeholder="Selecciona un tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Laptop">Laptop</SelectItem>
                <SelectItem value="Desktop">Desktop</SelectItem>
                <SelectItem value="Monitor">Monitor</SelectItem>
                <SelectItem value="Impresora">Impresora</SelectItem>
                <SelectItem value="Otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">Área</Label>
              <Input
                id="area"
                name="area"
                defaultValue={defaultValues?.area ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned_to">Asignado a</Label>
              <Input
                id="assigned_to"
                name="assigned_to"
                defaultValue={defaultValues?.assigned_to ?? ""}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Estado *</Label>
            <Select
              name="status"
              required
              defaultValue={defaultValues?.status ?? "Disponible"}
            >
              <SelectTrigger id="status" className="w-full">
                <SelectValue placeholder="Selecciona un estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Disponible">Disponible</SelectItem>
                <SelectItem value="Asignado">Asignado</SelectItem>
                <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
                <SelectItem value="Baja">Baja</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessories">Accesorios</Label>
            <Input
              id="accessories"
              name="accessories"
              defaultValue={defaultValues?.accessories ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment">Comentario</Label>
            <Textarea
              id="comment"
              name="comment"
              defaultValue={defaultValues?.comment ?? ""}
              rows={3}
            />
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <Button
              className="gap-5 bg-red-700 text-white hover:bg-red-800"
            >
              <Link href="/inventario">
                Cancelar
              </Link>
            </Button>
            <SubmitButton label={submitLabel} />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}