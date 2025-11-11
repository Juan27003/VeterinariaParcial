import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { VeterinariaService } from '../../infrastructure/services/veterinaria.service';
import { Mascota } from '../../core/domain/entities/mascota.entity';
import { Historial } from '../../core/domain/entities/historial.entity';
import { Cita } from '../../core/domain/entities/cita.entity'; 
import { FormatoFechaPipe } from '../../shared/pipes/formato-fecha.pipe';

@Component({
  selector: 'app-historial-mascotas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormatoFechaPipe],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card shadow">
            <div class="card-header bg-success text-white">
              <h3 class="mb-0">Historial Médico de Mascotas</h3>
            </div>
            <div class="card-body">

              <div class="row mb-4">
                <div class="col-md-6">
                  <div class="card">
                    <div class="card-header bg-primary text-white">
                      <h5 class="mb-0">Seleccionar Mascota</h5>
                    </div>
                    <div class="card-body">
                      <div class="mb-3">
                        <label class="form-label">Mascota</label>
                        <select class="form-select" (change)="seleccionarMascota($event)">
                          <option value="">Seleccionar mascota</option>
                          @for (mascota of mascotas(); track mascota.id) {
                            <option [value]="mascota.id">
                              {{ mascota.nombre }} - {{ mascota.especie }} ({{ mascota.raza }})
                            </option>
                          }
                        </select>
                      </div>

                      @if (mascotaSeleccionada()) {
                        <div class="card bg-light">
                          <div class="card-body">
                            <h6>Información de la Mascota</h6>
                            <p class="mb-1"><strong>Nombre:</strong> {{ mascotaSeleccionada()!.nombre }}</p>
                            <p class="mb-1"><strong>Especie/Raza:</strong> {{ mascotaSeleccionada()!.especie }} - {{ mascotaSeleccionada()!.raza }}</p>
                            <p class="mb-1"><strong>Edad:</strong> {{ mascotaSeleccionada()!.edad }} años</p>
                            <p class="mb-0"><strong>Peso Actual:</strong> {{ mascotaSeleccionada()!.peso }} kg</p>
                            <p class="mb-0">
                              <span class="badge" [class]="mascotaSeleccionada()!.esCachorro() ? 'bg-success' : 'bg-warning'">
                                {{ mascotaSeleccionada()!.esCachorro() ? 'Cachorro' : 'Adulto' }}
                              </span>
                              @if (mascotaSeleccionada()!.necesitaControlPeso()) {
                                <span class="badge bg-danger ms-1">Control de Peso</span>
                              }
                            </p>
                          </div>
                        </div>
                      }
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="card">
                    <div class="card-header bg-info text-white">
                      <h5 class="mb-0">Nuevo Registro Médico</h5>
                    </div>
                    <div class="card-body">
                      <form [formGroup]="formularioHistorial" (ngSubmit)="agregarRegistro()">
                        <div class="mb-3">
                          <label class="form-label">Veterinario</label>
                          <input type="text" class="form-control" formControlName="veterinario"
                                 [class.is-invalid]="formularioHistorial.get('veterinario')?.invalid && formularioHistorial.get('veterinario')?.touched">
                        </div>

                        <div class="mb-3">
                          <label class="form-label">Diagnóstico</label>
                          <textarea class="form-control" formControlName="diagnostico" rows="3"
                                    [class.is-invalid]="formularioHistorial.get('diagnostico')?.invalid && formularioHistorial.get('diagnostico')?.touched"
                                    placeholder="Descripción del diagnóstico..."></textarea>
                        </div>

                        <div class="mb-3">
                          <label class="form-label">Tratamiento</label>
                          <textarea class="form-control" formControlName="tratamiento" rows="2"
                                    placeholder="Medicamentos, procedimientos..."></textarea>
                        </div>

                        <div class="mb-3">
                          <label class="form-label">Observaciones</label>
                          <textarea class="form-control" formControlName="observaciones" rows="2"
                                    placeholder="Comportamiento, síntomas..."></textarea>
                        </div>

                        <div class="row">
                          <div class="col-md-6">
                            <div class="mb-3">
                              <label class="form-label">Peso Actual (kg)</label>
                              <input type="number" class="form-control" formControlName="pesoActual" step="0.1" min="0" max="200">
                            </div>
                          </div>
                          <div class="col-md-6">
                            <div class="mb-3">
                              <label class="form-label">Próxima Cita</label>
                              <input type="date" class="form-control" formControlName="proximaCita">
                            </div>
                          </div>
                        </div>

                        <div class="d-grid">
                          <button type="submit" class="btn btn-success" 
                                  [disabled]="formularioHistorial.invalid || !mascotaSeleccionada()">
                            Agregar al Historial
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>

              @if (mascotaSeleccionada() && historialesFiltrados().length > 0) {
                <div class="card">
                  <div class="card-header bg-warning text-dark">
                    <h5 class="mb-0">Historial Médico de {{ mascotaSeleccionada()!.nombre }}</h5>
                  </div>
                  <div class="card-body">
                    @for (historial of historialesFiltrados(); track historial.id) {
                      <div class="card mb-3" [class.border-success]="historial.esReciente()">
                        <div class="card-header d-flex justify-content-between align-items-center"
                             [class.bg-success]="historial.esReciente()"
                             [class.bg-light]="!historial.esReciente()">
                          <strong>{{ historial.fecha | formatoFecha }}</strong>
                          <div>
                            @if (historial.esReciente()) {
                              <span class="badge bg-success">Reciente</span>
                            }
                            @if (historial.necesitaSeguimiento()) {
                              <span class="badge bg-info ms-1">Seguimiento</span>
                            }
                          </div>
                        </div>
                        <div class="card-body">
                          <div class="row">
                            <div class="col-md-8">
                              <p class="mb-2"><strong>Veterinario:</strong> {{ historial.veterinario }}</p>
                              <p class="mb-2"><strong>Diagnóstico:</strong> {{ historial.diagnostico }}</p>
                              <p class="mb-2"><strong>Tratamiento:</strong> {{ historial.tratamiento }}</p>
                              <p class="mb-2"><strong>Observaciones:</strong> {{ historial.observaciones }}</p>
                            </div>
                            <div class="col-md-4">
                              <div class="card bg-light">
                                <div class="card-body text-center">
                                  <h6>Peso Registrado</h6>
                                  <h4 class="text-primary">{{ historial.pesoActual }} kg</h4>
                                  @if (historial.proximaCita) {
                                    <p class="mb-0 mt-2">
                                      <strong>Próxima cita:</strong><br>
                                      {{ historial.proximaCita | formatoFecha }}
                                    </p>
                                  }
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }

              @if (mascotaSeleccionada() && historialesFiltrados().length === 0) {
                <div class="alert alert-info text-center">
                  <h5>No hay registros médicos para {{ mascotaSeleccionada()!.nombre }}</h5>
                  <p class="mb-0">Agrega el primer registro médico usando el formulario.</p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HistorialMascotasComponent implements OnInit {
  private veterinariaService = inject(VeterinariaService);
  private fb = inject(FormBuilder);

  formularioHistorial: FormGroup;
  
  mascotas = signal<Mascota[]>([]);
  historiales = signal<Historial[]>([]);
  mascotaSeleccionada = signal<Mascota | null>(null);

  historialesFiltrados = computed(() => {
    const mascotaId = this.mascotaSeleccionada()?.id;
    if (!mascotaId) return [];
    
    return this.historiales()
      .filter(h => h.mascotaId === mascotaId)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  });

  constructor() {
    this.formularioHistorial = this.fb.group({
      veterinario: ['', [Validators.required, Validators.minLength(2)]],
      diagnostico: ['', [Validators.required, Validators.minLength(5)]],
      tratamiento: [''],
      observaciones: [''],
      pesoActual: [0, [Validators.required, Validators.min(0), Validators.max(200)]],
      proximaCita: ['']
    });
  }

  ngOnInit() {
    this.cargarMascotas();
    this.cargarHistoriales();
  }

  cargarMascotas() {
    this.veterinariaService.obtenerTodasMascotas().subscribe(mascotas => {
      this.mascotas.set(mascotas);
    });
  }

  cargarHistoriales() {
    this.veterinariaService.obtenerTodosHistoriales().subscribe(historiales => {
      this.historiales.set(historiales);
    });
  }

  seleccionarMascota(event: any) {
    const mascotaId = Number(event.target.value);
    const mascota = this.mascotas().find(m => m.id === mascotaId) || null;
    this.mascotaSeleccionada.set(mascota);
    
    if (mascota) {
      this.formularioHistorial.patchValue({
        pesoActual: mascota.peso
      });
    }
  }

  agregarRegistro() {
    if (this.formularioHistorial.valid && this.mascotaSeleccionada()) {
      const historialData = this.formularioHistorial.value;
      
      try {
        const historial = Historial.crear(
          Date.now(),
          this.mascotaSeleccionada()!.id,
          new Date(),
          historialData.veterinario,
          historialData.diagnostico,
          historialData.tratamiento,
          historialData.observaciones,
          historialData.pesoActual,
          historialData.proximaCita ? new Date(historialData.proximaCita) : undefined
        );

        this.veterinariaService.guardarHistorial(historial).subscribe({
          next: (historialGuardado) => {
            if (historialData.proximaCita) {
              this.crearCitaAutomatica(historialData.proximaCita, historialData.veterinario);
            }

            const mascotaActualizada = this.mascotaSeleccionada()!;
            mascotaActualizada.peso = historialData.pesoActual;
            
            this.veterinariaService.guardarMascota(mascotaActualizada).subscribe({
              next: () => {
                this.cargarHistoriales();
                this.formularioHistorial.patchValue({
                  pesoActual: mascotaActualizada.peso
                });
                
                this.formularioHistorial.reset({
                  pesoActual: mascotaActualizada.peso
                });
              },
              error: (error) => {
                console.error('Error actualizando mascota:', error);
              }
            });
          },
          error: (error) => {
            console.error('Error guardando historial:', error);
          }
        });

      } catch (error: any) {
        console.error('Error creando historial:', error.message);
      }
    }
  }

  private crearCitaAutomatica(fechaCita: string, veterinario: string) {
    try {
      const fecha = new Date(fechaCita);
      const cita = Cita.crear(
        Date.now() + 1,
        this.mascotaSeleccionada()!.id,
        fecha,
        '10:00',
        'consulta',
        `Cita de seguimiento con ${veterinario}. Diagnóstico previo: ${this.formularioHistorial.get('diagnostico')?.value}`
      );

      this.veterinariaService.guardarCita(cita).subscribe({
        next: () => {
          console.log('Cita creada automáticamente desde el historial');
        },
        error: (error) => {
          console.error('Error creando cita automática:', error);
        }
      });

    } catch (error: any) {
      console.error('Error en creación automática de cita:', error.message);
    }
  }
}