"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";

interface EquiposFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  tipo: string;
  onTipoChange: (value: string) => void;
  estado: string;
  onEstadoChange: (value: string) => void;
  tipos: string[];
  estados: string[];
  onClear: () => void;
  hasActiveFilters: boolean;
}

export default function EquiposFilters({
  search,
  onSearchChange,
  tipo,
  onTipoChange,
  estado,
  onEstadoChange,
  tipos,
  estados,
  onClear,
  hasActiveFilters,
}: EquiposFiltersProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por N° serie, marca, asignado a o área..."
          className="pl-9"
        />
      </div>

      <div className="flex gap-2">
        <Select value={tipo} onValueChange={onTipoChange}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50 shadow-lg">
            <SelectItem value="todos">Todos los tipos</SelectItem>
            {tipos.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={estado} onValueChange={onEstadoChange}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent className="bg-white z-50 shadow-lg">
            <SelectItem value="todos">Todos los estados</SelectItem>
            {estados.map((e) => (
              <SelectItem key={e} value={e}>
                {e}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClear}
            title="Limpiar filtros"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}