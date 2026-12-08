import { Equipo } from "@/types/equipo";

const equiposList: Equipo[] = [
    {
        id: "1",
        nombre: "Laptop Desarrollo 01",
        tipo: "Laptop",
        marca: "Dell",
        modelo: "Latitude 5420",
        numeroSerie: "DL5420-0001",
        estado: "Asignado",
        asignadoA: "Juan Pérez",
    },
    {
        id: "2",
        nombre: "Monitor Oficina 03",
        tipo: "Impresora",
        marca: "LG",
        modelo: "24MK430H",
        numeroSerie: "LG24-0003",
        estado: "Disponible",
    },
];

export default async function EquiposPage() {
    const equipos = equiposList;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Inventario de Equipos</h1>
            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Nombre</th>
                        <th className="border p-2 text-left">Tipo</th>
                        <th className="border p-2 text-left">Marca / Modelo</th>
                        <th className="border p-2 text-left">N° Serie</th>
                        <th className="border p-2 text-left">Estado</th>
                        <th className="border p-2 text-left">Asignado a</th>
                    </tr>
                </thead>
                <tbody>
                    {equipos.map((equipo) => (
                        <tr key={equipo.id}>
                            <td className="border p-2">{equipo.nombre}</td>
                            <td className="border p-2">{equipo.tipo}</td>
                            <td className="border p-2">
                                {equipo.marca} {equipo.modelo}
                            </td>
                            <td className="border p-2">{equipo.numeroSerie}</td>
                            <td className="border p-2">{equipo.estado}</td>
                            <td className="border p-2">{equipo.asignadoA ?? "—"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};