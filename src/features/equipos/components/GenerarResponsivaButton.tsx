"use client";

import { useTransition } from "react";
import { FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generarResponsiva } from "@/app/utils/generar-responsiva";
import { toast } from "sonner";
import { Equipo } from "@/types/equipo";

function descargarBase64(base64: string, filename: string) {
  const byteChars = atob(base64);
  const byteNumbers = Array.from(byteChars, (c) => c.charCodeAt(0));
  const blob = new Blob([new Uint8Array(byteNumbers)], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function GenerarResponsivaButton({ equipo }: { equipo: Equipo }) {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      try {
        const base64 = await generarResponsiva(equipo);
        descargarBase64(base64, `Responsiva-${equipo.serial_number}.docx`);
      } catch {
        toast.error("No se pudo generar la responsiva");
      }
    });
  };

  return (
    <Button variant="outline" size="lg" className="bg-blue-900 text-white cursor-pointer hover:bg-blue-950" onClick={handleClick} disabled={isPending}>
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <FileText className="h-4 w-4" />
      )}
      Generar Responsiva
    </Button>
  );
}