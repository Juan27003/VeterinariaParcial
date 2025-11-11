import { AggregateRoot, Validable } from './entity.base';

export class Mascota extends AggregateRoot<number> implements Validable {
  constructor(
    id: number,
    private _nombre: string,
    private _especie: string,
    private _raza: string,
    private _edad: number,
    private _peso: number,
    private _clienteId: number
  ) {
    super(id);
  }

  get nombre(): string { return this._nombre; }
  set nombre(value: string) { 
    if (!value || value.trim().length < 2) {
      throw new Error('El nombre de la mascota debe tener al menos 2 caracteres');
    }
    this._nombre = value.trim(); 
  }

  get especie(): string { return this._especie; }
  set especie(value: string) { 
    if (!value || value.trim().length === 0) {
      throw new Error('La especie es requerida');
    }
    this._especie = value.trim(); 
  }

  get raza(): string { return this._raza; }
  set raza(value: string) { 
    this._raza = value || 'Mixta';
  }

  get edad(): number { return this._edad; }
  set edad(value: number) { 
    if (value < 0 || value > 50) {
      throw new Error('La edad debe estar entre 0 y 50 años');
    }
    this._edad = value; 
  }

  get peso(): number { return this._peso; }
  set peso(value: number) { 
    if (value < 0 || value > 200) {
      throw new Error('El peso debe estar entre 0 y 200 kg');
    }
    this._peso = value; 
  }

  get clienteId(): number { return this._clienteId; }


  esCachorro(): boolean {
    return this._edad < 2;
  }

  necesitaControlPeso(): boolean {
    const pesosIdeal: { [key: string]: { min: number; max: number } } = {
      'perro': { min: 5, max: 40 },
      'gato': { min: 3, max: 7 },
      'ave': { min: 0.1, max: 2 },
      'roedor': { min: 0.05, max: 1 }
    };

    const ideal = pesosIdeal[this._especie.toLowerCase()];
    if (!ideal) return false;

    return this._peso < ideal.min || this._peso > ideal.max;
  }

  obtenerCategoriaEdad(): string {
    if (this._edad < 1) return 'Cachorro/Bebé';
    if (this._edad < 7) return 'Adulto Joven';
    if (this._edad < 12) return 'Adulto';
    return 'Senior';
  }


  obtenerInformacion(): string {
    return `${this._nombre} - ${this._especie} (${this._raza}), ${this._edad} años, ${this._peso}kg`;
  }


  isValid(): boolean {
    return this.getErrors().length === 0;
  }

  getErrors(): string[] {
    const errors: string[] = [];
    
    if (!this._nombre || this._nombre.length < 2) {
      errors.push('El nombre debe tener al menos 2 caracteres');
    }
    
    if (!this._especie || this._especie.length === 0) {
      errors.push('La especie es requerida');
    }
    
    if (this._edad < 0 || this._edad > 50) {
      errors.push('La edad debe estar entre 0 y 50 años');
    }
    
    if (this._peso < 0 || this._peso > 200) {
      errors.push('El peso debe estar entre 0 y 200 kg');
    }
    
    if (!this._clienteId) {
      errors.push('El ID del cliente es requerido');
    }
    
    return errors;
  }


  static crear(
    id: number,
    nombre: string,
    especie: string,
    raza: string,
    edad: number,
    peso: number,
    clienteId: number
  ): Mascota {
    const mascota = new Mascota(id, nombre, especie, raza, edad, peso, clienteId);
    
    if (!mascota.isValid()) {
      throw new Error(`Mascota inválida: ${mascota.getErrors().join(', ')}`);
    }
    
    return mascota;
  }
}