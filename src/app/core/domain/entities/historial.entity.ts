import { Entity, Validable } from './entity.base';

export class Historial extends Entity<number> implements Validable {
  constructor(
    id: number,
    private _mascotaId: number,
    private _fecha: Date,
    private _veterinario: string,
    private _diagnostico: string,
    private _tratamiento: string,
    private _observaciones: string,
    private _pesoActual: number,
    private _proximaCita?: Date
  ) {
    super(id);
  }

  get mascotaId(): number { return this._mascotaId; }
  
  get fecha(): Date { return this._fecha; }
  set fecha(value: Date) { 
    if (value > new Date()) {
      throw new Error('La fecha del historial no puede ser futura');
    }
    this._fecha = value; 
  }

  get veterinario(): string { return this._veterinario; }
  set veterinario(value: string) { 
    if (!value || value.trim().length < 2) {
      throw new Error('El nombre del veterinario es requerido');
    }
    this._veterinario = value.trim(); 
  }

  get diagnostico(): string { return this._diagnostico; }
  set diagnostico(value: string) { 
    if (!value || value.trim().length < 5) {
      throw new Error('El diagnóstico debe tener al menos 5 caracteres');
    }
    this._diagnostico = value.trim(); 
  }

  get tratamiento(): string { return this._tratamiento; }
  set tratamiento(value: string) { 
    this._tratamiento = value || 'No se prescribe tratamiento'; 
  }

  get observaciones(): string { return this._observaciones; }
  set observaciones(value: string) { this._observaciones = value; }

  get pesoActual(): number { return this._pesoActual; }
  set pesoActual(value: number) { 
    if (value < 0 || value > 200) {
      throw new Error('El peso debe estar entre 0 y 200 kg');
    }
    this._pesoActual = value; 
  }

  get proximaCita(): Date | undefined { return this._proximaCita; }
  set proximaCita(value: Date | undefined) { 
    if (value && value <= new Date()) {
      throw new Error('La próxima cita debe ser futura');
    }
    this._proximaCita = value; 
  }

  necesitaSeguimiento(): boolean {
    return !!this._proximaCita;
  }

  esReciente(): boolean {
    const diferencia = new Date().getTime() - this._fecha.getTime();
    const dias = diferencia / (1000 * 60 * 60 * 24);
    return dias <= 30;
  }

  obtenerResumen(): string {
    return `${this._fecha.toLocaleDateString()} - ${this._diagnostico.substring(0, 50)}${this._diagnostico.length > 50 ? '...' : ''}`;
  }

  isValid(): boolean {
    return this.getErrors().length === 0;
  }

  getErrors(): string[] {
    const errors: string[] = [];
    
    if (!this._mascotaId) {
      errors.push('El ID de la mascota es requerido');
    }
    
    if (!this._veterinario || this._veterinario.length < 2) {
      errors.push('El veterinario es requerido');
    }
    
    if (!this._diagnostico || this._diagnostico.length < 5) {
      errors.push('El diagnóstico debe tener al menos 5 caracteres');
    }
    
    if (this._pesoActual < 0 || this._pesoActual > 200) {
      errors.push('El peso debe estar entre 0 y 200 kg');
    }
    
    if (this._fecha > new Date()) {
      errors.push('La fecha no puede ser futura');
    }
    
    return errors;
  }

  static crear(
    id: number,
    mascotaId: number,
    fecha: Date,
    veterinario: string,
    diagnostico: string,
    tratamiento: string,
    observaciones: string,
    pesoActual: number,
    proximaCita?: Date
  ): Historial {
    const historial = new Historial(
      id,
      mascotaId,
      fecha,
      veterinario,
      diagnostico,
      tratamiento,
      observaciones,
      pesoActual,
      proximaCita
    );
    
    if (!historial.isValid()) {
      throw new Error(`Historial inválido: ${historial.getErrors().join(', ')}`);
    }
    
    return historial;
  }
}