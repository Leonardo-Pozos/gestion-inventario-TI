import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Equipo } from "@/types/equipo";
import { Eye } from "lucide-react";
import { EquipoDetails } from "./EquipoDetails";

export function EquipoDetailsDialog({ equipo }: { equipo: Equipo }) {
  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger
          render={
            <DialogTrigger
              render={
                <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
                  <Eye className="h-4 w-4 text-slate-600" />
                </Button>
              }
            />
          }
        />
        <TooltipContent className="bg-slate-900 text-white text-xs px-2 py-1 rounded-md shadow-md z-50">Ver detalles</TooltipContent>
      </Tooltip>

      <DialogContent className="bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Detalles del equipo</DialogTitle>
        </DialogHeader>
        <EquipoDetails equipo={equipo} />
      </DialogContent>
    </Dialog>
  );
}