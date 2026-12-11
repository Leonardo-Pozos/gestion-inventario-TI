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
import { Filter, Layers, Search, X } from "lucide-react";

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
    <div className="mb-4 rounded-xl border border-slate-200/90 bg-white p-3 shadow-2xs">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
        {/* Buscador principal */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por N° serie, marca, asignado a o área..."
            className="h-9 border-slate-200 bg-slate-50/60 pl-9 pr-8 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-[#0f2354]"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Borrar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Selectores y acción de limpiar */}
        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <Select
            value={tipo}
            onValueChange={(value) => {
              if (value !== null) {
                onTipoChange(value);
              }
            }}
          >            
          <SelectTrigger className="h-9 w-full border-slate-200 bg-slate-50/60 text-sm text-slate-700 hover:bg-slate-100/70 focus:ring-1 focus:ring-[#0f2354] sm:w-[165px]">
              <div className="flex items-center gap-2 truncate">
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#0f2354]/75" />
                <span className="truncate">
                  {tipo === "todos" ? "Tipo: Todos" : tipo}
                </span>
              </div>
              <SelectValue className="sr-only" placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent className="z-50 border-slate-200 bg-white shadow-lg">
              <SelectItem value="todos" className="text-sm">
                Todos los tipos
              </SelectItem>
              {tipos.map((t) => (
                <SelectItem key={t} value={t} className="text-sm">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={estado}
            onValueChange={(value) => {
              if (value !== null) {
                onEstadoChange(value);
              }
            }}
          >            
          <SelectTrigger className="h-9 w-full border-slate-200 bg-slate-50/60 text-sm text-slate-700 hover:bg-slate-100/70 focus:ring-1 focus:ring-[#0f2354] sm:w-[175px]">
              <div className="flex items-center gap-2 truncate">
                <Filter className="h-3.5 w-3.5 shrink-0 text-[#0f2354]/75" />
                <span className="truncate">
                  {estado === "todos" ? "Estado: Todos" : estado}
                </span>
              </div>
              <SelectValue className="sr-only" placeholder="Estado" />
            </SelectTrigger>
            <SelectContent className="z-50 border-slate-200 bg-white shadow-lg">
              <SelectItem value="todos" className="text-sm">
                Todos los estados
              </SelectItem>
              {estados.map((e) => (
                <SelectItem key={e} value={e} className="text-sm">
                  {e}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClear}
              className="h-9 shrink-0 gap-1.5 border-slate-200 px-3 text-xs font-medium text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <X className="h-3.5 w-3.5" />
              Limpiar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}