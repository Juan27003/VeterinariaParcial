import { AggregateRoot, Validable } from './entity.base';

export class Cita extends AggregateRoot<number> implements Validable {
  private _fechaCreacion: Date = new Date();

  constructor(
    id: number,
    private _mascotaId: number,
    private _fecha: Date,
    private _hora: string,
    private _tipo: 'consulta' | 'vacunación' | 'cirugía' | 'emergencia',
    private _estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada',
    private _notas: string
  ) {
    super(id);
  }

  get mascotaId(): number { return this._mascotaId; }

  get fecha(): Date { return this._fecha; }
  set fecha(value: Date) { 
    if (value < new Date()) {
      throw new Error('La fecha no puede ser en el pasado');
    }
    this._fecha = value; 
  }

  get hora(): string { return this._hora; }
  set hora(value: string) { 
    if (!this.validarHora(value)) {
      throw new Error('Formato de hora inválido (HH:MM)');
    }
    this._hora = value; 
  }

  get tipo(): string { return this._tipo; }
  set tipo(value: 'consulta' | 'vacunación' | 'cirugía' | 'emergencia') { 
    this._tipo = value; 
  }

  get estado(): string { return this._estado; }

  get notas(): string { return this._notas; }
  set notas(value: string) { this._notas = value; }

  get fechaCreacion(): Date { return this._fechaCreacion; }

  confirmar(): void {
    if (this._estado !== 'pendiente') {
      throw new Error('Solo se pueden confirmar citas pendientes');
    }
    this._estado = 'confirmada';
  }

  completar(): void {
    if (this._estado !== 'confirmada') {
      throw new Error('Solo se pueden completar citas confirmadas');
    }
    this._estado = 'completada';
  }

  cancelar(): void {
    if (this._estado === 'completada') {
      throw new Error('No se pueden cancelar citas completadas');
    }
    this._estado = 'cancelada';
  }

  reagendar(nuevaFecha: Date, nuevaHora: string): void {
    if (this._estado === 'completada' || this._estado === 'cancelada') {
      throw new Error('No se puede reagendar una cita completada o cancelada');
    }
    
    this.fecha = nuevaFecha;
    this.hora = nuevaHora;
    this._estado = 'pendiente';
  }

  esHoy(): boolean {
    const hoy = new Date();
    return this._fecha.toDateString() === hoy.toDateString();
  }

  esProxima(): boolean {
    const ahora = new Date();
    const fechaCita = new Date(this._fecha);
    const diferencia = fechaCita.getTime() - ahora.getTime();
    const horasDiferencia = diferencia / (1000 * 60 * 60);
    
    return horasDiferencia <= 24 && horasDiferencia > 0;
  }

  obtenerInformacion(): string {
    return `Cita ${this._tipo} - ${this._fecha.toLocaleDateString()} ${this._hora} - ${this._estado}`;
  }

  isValid(): boolean {
    return this.getErrors().length === 0;
  }

  getErrors(): string[] {
    const errors: string[] = [];
    
    if (!this._mascotaId) {
      errors.push('El ID de la mascota es requerido');
    }
    
    if (!this._fecha || this._fecha < new Date()) {
      errors.push('La fecha debe ser futura');
    }
    
    if (!this.validarHora(this._hora)) {
      errors.push('La hora debe tener formato HH:MM');
    }
    
    if (!this._tipo) {
      errors.push('El tipo de cita es requerido');
    }
    
    if (!this._estado) {
      errors.push('El estado de la cita es requerido');
    }
    
    return errors;
  }

  private validarHora(hora: string): boolean {
    return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(hora);
  }

  static crear(
    id: number,
    mascotaId: number,
    fecha: Date,
    hora: string,
    tipo: 'consulta' | 'vacunación' | 'cirugía' | 'emergencia',
    notas: string = ''
  ): Cita {
    const cita = new Cita(id, mascotaId, fecha, hora, tipo, 'pendiente', notas);
    
    if (!cita.isValid()) {
      throw new Error(`Cita inválida: ${cita.getErrors().join(', ')}`);
    }
    
    return cita;
  }
}