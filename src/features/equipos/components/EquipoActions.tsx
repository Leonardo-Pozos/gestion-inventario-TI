"use client";

import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { eliminarEquipo } from "../../../app/(navbar)/inventario/actions";
import { Equipo } from "@/types/equipo";
import { EquipoDetailsDialog } from "./EquipoDetailsDialog";

export default function EquipoActions({ equipo }: { equipo: Equipo }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await eliminarEquipo(equipo.id);
        toast.success("Equipo eliminado correctamente");
      } catch (error) {
        toast.error("No se pudo eliminar el equipo", {
          description:
            error instanceof Error
              ? error.message
              : "Ocurrió un error inesperado. Intenta de nuevo.",
        });
      }
    });
  };

  return (
    <div>
      <EquipoDetailsDialog equipo={equipo} />
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              nativeButton={false}
              render={<Link href={`/inventario/${equipo.id}/editar`} />}
            >
              <Pencil className="h-4 w-4 text-slate-600" />
            </Button>
          }
        />
        <TooltipContent className="bg-slate-900 text-white text-xs px-2 py-1 rounded-md shadow-md z-50">Editar</TooltipContent>
      </Tooltip>

      <AlertDialog>
        <Tooltip>
          <TooltipTrigger
            render={
              <AlertDialogTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={isPending}
                    className="h-8 w-8 hover:bg-red-50 cursor-pointer"
                  >
                    {isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin text-red-600" />
                    ) : (
                      <Trash2 className="h-4 w-4 text-red-600" />
                    )}
                  </Button>
                }
              />
            }
          />
          <TooltipContent className="bg-slate-900 text-white text-xs px-2 py-1 rounded-md shadow-md z-50">
            Eliminar
          </TooltipContent>
        </Tooltip>

        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar este equipo?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. El equipo se eliminará
              permanentemente del inventario.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-700 focus:ring-red-600 cursor-pointer text-white"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}