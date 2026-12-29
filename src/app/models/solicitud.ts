export interface Solicitud {
  id?: string;
  mascotaInteresada: string | null;
  nombreSolicitante: string;
  correo: string;
  telefono: string;
  motivo: string;
  fecha: string;
  estado: string;
}
