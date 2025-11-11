import { AggregateRoot, Validable } from './entity.base';

export class Cliente extends AggregateRoot<number> implements Validable {
  private _mascotasIds: number[] = [];

  constructor(
    id: number,
    private _nombre: string,
    private _telefono: string,
    private _email: string,
    private _direccion: string
  ) {
    super(id);
  }


  get nombre(): string { return this._nombre; }
  set nombre(value: string) { 
    if (!value || value.trim().length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres');
    }
    this._nombre = value.trim(); 
  }

  get telefono(): string { return this._telefono; }
  set telefono(value: string) { 
  if (!this.validarTelefono(value)) {
    throw new Error('Formato de teléfono inválido. Debe tener 9 dígitos');
  }
  this._telefono = value; 
  }

  get email(): string { return this._email; }
  set email(value: string) { 
    if (!this.validarEmail(value)) {
      throw new Error('Formato de email inválido');
    }
    this._email = value; 
  }

  get direccion(): string { return this._direccion; }
  set direccion(value: string) { this._direccion = value; }

  get mascotasIds(): ReadonlyArray<number> { 
    return [...this._mascotasIds];
  }

  agregarMascota(mascotaId: number): void {
    if (this._mascotasIds.includes(mascotaId)) {
      throw new Error('La mascota ya está registrada con este cliente');
    }
    this._mascotasIds.push(mascotaId);
  }

  removerMascota(mascotaId: number): void {
    this._mascotasIds = this._mascotasIds.filter(id => id !== mascotaId);
  }

  tieneMascotas(): boolean {
    return this._mascotasIds.length > 0;
  }

  obtenerInformacion(): string {
    return `Cliente: ${this._nombre} (${this._email})`;
  }

  isValid(): boolean {
    return this.getErrors().length === 0;
  }

  getErrors(): string[] {
  const errors: string[] = [];
  
  if (!this._nombre || this._nombre.length < 2) {
    errors.push('El nombre debe tener al menos 2 caracteres');
  }
  
  if (!this.validarTelefono(this._telefono)) {
    errors.push('El teléfono debe tener 9 dígitos'); 
  }
  
  if (!this.validarEmail(this._email)) {
    errors.push('El email no tiene formato válido');
  }
  
  return errors;
  }

  private validarTelefono(telefono: string): boolean {
  return /^\d{9}$/.test(telefono.replace(/\D/g, ''));
}

  private validarEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}