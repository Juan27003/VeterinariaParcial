export interface Historial {
  id: number;
  mascotaId: number;
  fecha: Date;
  veterinario: string;
  diagnostico: string;
  tratamiento: string;
  observaciones: string;
  pesoActual: number;
  proximaCita?: Date;
}