import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VeterinariaService } from '../../infrastructure/services/veterinaria.service';
import { Cliente } from '../../core/domain/entities/cliente.entity';
import { Mascota } from '../../core/domain/entities/mascota.entity';
import { COLORS } from '../../shared/utils/colors.constants';

@Component({
  selector: 'app-registro-mascotas',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule
  ],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card border-0 shadow-lg" style="border-radius: 15px;">
            <div class="card-header text-white py-3" 
                 [style.background]="COLORS.primary.gradient"
                 style="border-radius: 15px 15px 0 0;">
              <h3 class="mb-0 d-flex align-items-center">
                Registro de Mascotas y Clientes
              </h3>
            </div>
            <div class="card-body">
              @if (mostrarFormularioCliente()) {
                <form [formGroup]="formularioCliente" (ngSubmit)="registrarCliente()">
                  <div class="row">
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Nombre del Cliente</label>
                        <input type="text" class="form-control" formControlName="nombre" 
                               [class.is-invalid]="formularioCliente.get('nombre')?.invalid && formularioCliente.get('nombre')?.touched"
                               placeholder="Ingrese nombre completo">
                        @if (formularioCliente.get('nombre')?.invalid && formularioCliente.get('nombre')?.touched) {
                          <div class="invalid-feedback">
                            El nombre es requerido y debe tener al menos 2 caracteres
                          </div>
                        }
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="mb-3">
                      <label class="form-label fw-semibold">Teléfono</label>
                      <input type="text" class="form-control" formControlName="telefono"
                            [class.is-invalid]="formularioCliente.get('telefono')?.invalid && formularioCliente.get('telefono')?.touched"
                            placeholder="9 dígitos">
                      @if (formularioCliente.get('telefono')?.invalid && formularioCliente.get('telefono')?.touched) {
                        <div class="invalid-feedback">
                          El teléfono debe tener 9 dígitos
                        </div>
                      }
                    </div>
                    </div>
                  </div>
                  
                  <div class="row">
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Email</label>
                        <input type="email" class="form-control" formControlName="email"
                               [class.is-invalid]="formularioCliente.get('email')?.invalid && formularioCliente.get('email')?.touched"
                               placeholder="correo@ejemplo.com">
                        @if (formularioCliente.get('email')?.invalid && formularioCliente.get('email')?.touched) {
                          <div class="invalid-feedback">
                            Ingrese un email válido
                          </div>
                        }
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Dirección</label>
                        <input type="text" class="form-control" formControlName="direccion"
                               placeholder="Dirección completa">
                      </div>
                    </div>
                  </div>
                  
                  <div class="d-grid">
                    <button type="submit" class="btn py-2 fw-semibold" 
                            [style.background]="COLORS.secondary.gradient"
                            [style.border]="'none'"
                            [disabled]="formularioCliente.invalid">
                      <span class="text-white">Registrar Cliente y Continuar</span>
                    </button>
                  </div>
                </form>
              }

              @if (mostrarFormularioMascota()) {
                <form [formGroup]="formularioMascota" (ngSubmit)="registrarMascota()" class="mt-4">
                  <h5 class="fw-bold" [style.color]="COLORS.primary.dark">
                    Registrar Mascota para: {{ clienteSeleccionado()?.nombre }}
                  </h5>
                  
                  <div class="row">
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Nombre de la Mascota</label>
                        <input type="text" class="form-control" formControlName="nombre"
                               [class.is-invalid]="formularioMascota.get('nombre')?.invalid && formularioMascota.get('nombre')?.touched"
                               placeholder="Nombre de la mascota">
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Especie</label>
                        <select class="form-select" formControlName="especie">
                          <option value="">Seleccionar especie</option>
                          <option value="Perro">🐶 Perro</option>
                          <option value="Gato">🐱 Gato</option>
                          <option value="Ave">🐦 Ave</option>
                          <option value="Roedor">🐹 Roedor</option>
                          <option value="Reptil">🦎 Reptil</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div class="row">
                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Raza</label>
                        <input type="text" class="form-control" formControlName="raza"
                               placeholder="Raza o mezcla">
                      </div>
                    </div>
                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Edad (años)</label>
                        <input type="number" class="form-control" formControlName="edad" min="0" max="50"
                               placeholder="0">
                      </div>
                    </div>
                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label fw-semibold">Peso (kg)</label>
                        <input type="number" class="form-control" formControlName="peso" step="0.1" min="0" max="200"
                               placeholder="0.0">
                      </div>
                    </div>
                  </div>
                  
                  <div class="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button type="button" class="btn btn-secondary me-md-2 px-4"
                            (click)="volverACliente()">
                      Volver
                    </button>
                    <button type="submit" class="btn px-4 fw-semibold" 
                            [style.background]="COLORS.primary.gradient"
                            [style.border]="'none'"
                            [disabled]="formularioMascota.invalid">
                      <span class="text-white">Registrar Mascota</span>
                    </button>
                  </div>
                </form>
              }

              @if (mensajeExito()) {
                <div class="alert mt-3 text-white fw-semibold"
                     [style.background]="COLORS.status.success"
                     style="border: none; border-radius: 10px;">
                  {{ mensajeExito() }}
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .card:hover {
      transform: translateY(-2px);
    }
    .form-control, .form-select {
      border-radius: 8px;
      border: 1px solid #dee2e6;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .form-control:focus, .form-select:focus {
      border-color: #4CAF50;
      box-shadow: 0 0 0 0.2rem rgba(76, 175, 80, 0.25);
    }
    .btn {
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    .btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }
  `]
})
export class RegistroMascotasComponent implements OnInit {
  private veterinariaService = inject(VeterinariaService);
  private fb = inject(FormBuilder);

  formularioCliente: FormGroup;
  formularioMascota: FormGroup;
  
  mostrarFormularioCliente = signal(true);
  mostrarFormularioMascota = signal(false);
  clienteSeleccionado = signal<Cliente | null>(null);
  mensajeExito = signal('');
  clientesRegistrados = signal<Cliente[]>([]);
  mascotasRegistradas = signal<Mascota[]>([]);

  COLORS = COLORS;

  constructor() {
    this.formularioCliente = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      direccion: ['']
    });

    this.formularioMascota = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      especie: ['', Validators.required],
      raza: [''],
      edad: [0, [Validators.required, Validators.min(0), Validators.max(50)]],
      peso: [0, [Validators.required, Validators.min(0), Validators.max(200)]]
    });
  }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.veterinariaService.obtenerTodosClientes().subscribe(clientes => {
      this.clientesRegistrados.set(clientes);
    });
    
    this.veterinariaService.obtenerTodasMascotas().subscribe(mascotas => {
      this.mascotasRegistradas.set(mascotas);
    });
  }

  registrarCliente() {
    if (this.formularioCliente.valid) {
      const clienteData = this.formularioCliente.value;
      const cliente = new Cliente(
        Date.now(),
        clienteData.nombre,
        clienteData.telefono,
        clienteData.email,
        clienteData.direccion
      );

      if (cliente.isValid()) {
        this.veterinariaService.guardarCliente(cliente).subscribe({
          next: (clienteGuardado) => {
            this.clienteSeleccionado.set(clienteGuardado);
            this.mostrarFormularioCliente.set(false);
            this.mostrarFormularioMascota.set(true);
            this.mensajeExito.set('');
            this.cargarDatos();
          },
          error: (error) => {
            this.mensajeExito.set(`Error: ${error.message}`);
          }
        });
      }
    }
  }

  registrarMascota() {
    if (this.formularioMascota.valid && this.clienteSeleccionado()) {
      const mascotaData = this.formularioMascota.value;
      
      try {
        const mascota = Mascota.crear(
          Date.now(),
          mascotaData.nombre,
          mascotaData.especie,
          mascotaData.raza,
          mascotaData.edad,
          mascotaData.peso,
          this.clienteSeleccionado()!.id
        );

        this.veterinariaService.guardarMascota(mascota).subscribe({
          next: (mascotaGuardada) => {
            this.mensajeExito.set(`¡Mascota ${mascotaData.nombre} registrada exitosamente!`);
            this.formularioMascota.reset();
            this.mostrarFormularioMascota.set(false);
            this.mostrarFormularioCliente.set(true);
            this.formularioCliente.reset();
            this.clienteSeleccionado.set(null);
            this.cargarDatos();
          },
          error: (error) => {
            this.mensajeExito.set(`Error: ${error.message}`);
          }
        });

      } catch (error: any) {
        this.mensajeExito.set(`Error: ${error.message}`);
      }
    }
  }

  volverACliente() {
    this.mostrarFormularioCliente.set(true);
    this.mostrarFormularioMascota.set(false);
    this.mensajeExito.set('');
  }
}