"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SubmitButton({ 
  label = "Guardar" 
}: { 
  label?: string 
}){
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="gap-2 bg-blue-950 text-white cursor-pointer">
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {pending ? "Guardando..." : label}
    </Button>
  );
}