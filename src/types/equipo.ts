export interface Equipo {
  id: string;
  created_at: string;
  serial_number: string;
  brand: string;
  model: string;
  type: string;
  assigned_to: string | null;
  area: string | null;
  ip_address: string | null;
  accessories: string | null;
  status: string;
  updated_at: string | null;
  comment: string | null;
}