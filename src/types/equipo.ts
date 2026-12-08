export interface Equipo {
    id: string;
    nombre: string;
    tipo: "Laptop" | "PC" | "Impresora";
    marca: string;
    modelo: string;
    numeroSerie: string;
    estado: "Disponible" | "Asignado" | "Mantenimiento" | "Baja";
    asignadoA?: string;
    fechaCompra?: string;
}