export interface Cita {
  id: number;
  mascotaId: number;
  fecha: Date;
  hora: string;
  tipo: 'consulta' | 'vacunación' | 'cirugía' | 'emergencia';
  estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  notas: string;
}