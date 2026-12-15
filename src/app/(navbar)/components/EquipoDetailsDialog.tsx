import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4 text-slate-600" />
                </Button>
              }
            />
          }
        />
        <TooltipContent>Ver detalles</TooltipContent>
      </Tooltip>

      <DialogContent className="bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Detalles del equipo</DialogTitle>
        </DialogHeader>
        <EquipoDetails equipo={equipo} />
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cerrar</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}