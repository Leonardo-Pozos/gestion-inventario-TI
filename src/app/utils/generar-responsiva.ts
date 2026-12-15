"use server";

import fs from "fs";
import path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { Equipo } from "@/types/equipo";
import { parseAccesorios } from "@/lib/validations/equipo";

export async function generarResponsiva(equipo: Equipo) {
  const templatePath = path.join(
    process.cwd(),
    "/src/lib/templates/responsiva-template.docx"
  );
  const content = fs.readFileSync(templatePath, "binary");

  const zip = new PizZip(content);
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
  });

  const accesorios = parseAccesorios(equipo.accessories);

  doc.render({
    fecha: new Date().toLocaleDateString("es-MX"),
    nombre: equipo.assigned_to || "N/A",
    descripcion: [equipo.brand, equipo.model].filter(Boolean).join(" ") || equipo.type,
    serie: equipo.serial_number,
    accesorios: accesorios.length ? accesorios.join(", ") : "Ninguno",
  });

  const buffer = doc.getZip().generate({ type: "nodebuffer" });

  // Lo regresamos como base64 para poder devolverlo desde una Server Action
  return buffer.toString("base64");
}