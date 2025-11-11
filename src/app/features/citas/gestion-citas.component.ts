import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { VeterinariaService } from '../../infrastructure/services/veterinaria.service';
import { Mascota } from '../../core/domain/entities/mascota.entity';
import { Cita } from '../../core/domain/entities/cita.entity';
import { FormatoFechaPipe } from '../../shared/pipes/formato-fecha.pipe';
import { EstadoCitaPipe } from '../../shared/pipes/estado-cita.pipe';
import { TipoCitaPipe } from '../../shared/pipes/tipo-cita.pipe';
import { ResaltarCitaDirective } from '../../shared/directives/resaltar-cita.directive';

@Component({
  selector: 'app-gestion-citas',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    FormatoFechaPipe,
    EstadoCitaPipe,
    TipoCitaPipe,
    ResaltarCitaDirective
  ],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card border-0 shadow-sm">
            <div class="card-header border-0 py-3" style="background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);">
              <h3 class="mb-0 text-white"><i class="fas fa-calendar-alt me-2"></i>Gestión de Citas</h3>
            </div>
            <div class="card-body bg-light">
              <div class="row">
                <div class="col-md-6">
                  <div class="card border-0 shadow-sm">
                    <div class="card-header border-0 py-3" style="background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);">
                      <h5 class="mb-0 text-white"><i class="fas fa-plus-circle me-2"></i>Agendar Nueva Cita</h5>
                    </div>
                    <div class="card-body">
                      <form [formGroup]="formularioCita" (ngSubmit)="agendarCita()">
                        <div class="mb-3">
                          <label class="form-label fw-medium text-dark">Mascota</label>
                          <select class="form-select border-1" formControlName="mascotaId" 
                                  [class.is-invalid]="formularioCita.get('mascotaId')?.invalid && formularioCita.get('mascotaId')?.touched">
                            <option value="">Seleccionar mascota</option>
                            @for (mascota of mascotasDisponibles(); track mascota.id) {
                              <option [value]="mascota.id">
                                {{ mascota.nombre }} - {{ mascota.especie }} ({{ mascota.clienteId }})
                              </option>
                            }
                          </select>
                          @if (formularioCita.get('mascotaId')?.invalid && formularioCita.get('mascotaId')?.touched) {
                            <div class="invalid-feedback">
                              Seleccione una mascota
                            </div>
                          }
                        </div>

                        <div class="row">
                          <div class="col-md-6">
                            <div class="mb-3">
                              <label class="form-label fw-medium text-dark">Fecha</label>
                              <input type="date" class="form-control border-1" formControlName="fecha"
                                     [class.is-invalid]="formularioCita.get('fecha')?.invalid && formularioCita.get('fecha')?.touched"
                                     [min]="fechaMinima()">
                              @if (formularioCita.get('fecha')?.invalid && formularioCita.get('fecha')?.touched) {
                                <div class="invalid-feedback">
                                  La fecha es requerida y debe ser futura
                                </div>
                              }
                            </div>
                          </div>
                          <div class="col-md-6">
                            <div class="mb-3">
                              <label class="form-label fw-medium text-dark">Hora</label>
                              <select class="form-select border-1" formControlName="hora">
                                <option value="">Seleccionar hora</option>
                                <option value="09:00">09:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="12:00">12:00 PM</option>
                                <option value="14:00">02:00 PM</option>
                                <option value="15:00">03:00 PM</option>
                                <option value="16:00">04:00 PM</option>
                                <option value="17:00">05:00 PM</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div class="mb-3">
                          <label class="form-label fw-medium text-dark">Tipo de Cita</label>
                          <select class="form-select border-1" formControlName="tipo">
                            <option value="">Seleccionar tipo</option>
                            <option value="consulta">Consulta General</option>
                            <option value="vacunación">Vacunación</option>
                            <option value="cirugía">Cirugía</option>
                            <option value="emergencia">Emergencia</option>
                          </select>
                        </div>

                        <div class="mb-3">
                          <label class="form-label fw-medium text-dark">Notas</label>
                          <textarea class="form-control border-1" formControlName="notas" rows="3" 
                                    placeholder="Observaciones o síntomas..."></textarea>
                        </div>

                        <div class="d-grid">
                          <button type="submit" class="btn py-2 fw-medium border-0" 
                                  [disabled]="formularioCita.invalid"
                                  style="background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%); color: white;">
                            <i class="fas fa-calendar-plus me-2"></i>Agendar Cita
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="card border-0 shadow-sm">
                    <div class="card-header border-0 py-3" style="background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);">
                      <h5 class="mb-0 text-white"><i class="fas fa-list-alt me-2"></i>Citas Programadas</h5>
                    </div>
                    <div class="card-body" style="max-height: 500px; overflow-y: auto;">
                      @if (citas().length === 0) {
                        <p class="text-muted text-center py-4">No hay citas programadas</p>
                      }
                      
                      @for (cita of citas(); track cita.id) {
                        <div class="card mb-3 border-0 shadow-sm" [appResaltarCita]="cita.tipo" [tipoResaltado]="'tipo'">
                          <div class="card-body py-3">
                            <div class="d-flex justify-content-between align-items-start">
                              <div class="flex-grow-1">
                                <h6 class="card-title fw-medium text-dark mb-2">{{ cita.tipo | tipoCita }}</h6>
                                <p class="card-text mb-1 text-muted small">
                                  <strong>Fecha:</strong> {{ cita.fecha | formatoFecha }}
                                </p>
                                <p class="card-text mb-1 text-muted small">
                                  <strong>Hora:</strong> {{ cita.hora }}
                                </p>
                                <p class="card-text mb-2 text-muted small">
                                  <strong>Estado:</strong> 
                                  <span class="badge rounded-pill fw-normal text-dark" [appResaltarCita]="cita.estado" [tipoResaltado]="'estado'">
                                    {{ cita.estado | estadoCita }}
                                  </span>
                                </p>
                                @if (cita.notas) {
                                  <p class="card-text mb-0 text-muted small">
                                    <strong>Notas:</strong> {{ cita.notas }}
                                  </p>
                                }
                              </div>
                              <div class="btn-group-vertical ms-3">
                                @if (cita.estado === 'pendiente') {
                                  <button class="btn btn-sm mb-1 border-0 fw-medium" 
                                          (click)="confirmarCita(cita.id)"
                                          style="background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%); color: white;">
                                    <i class="fas fa-check me-1"></i>Confirmar
                                  </button>
                                }
                                @if (cita.estado === 'confirmada') {
                                  <button class="btn btn-sm mb-1 border-0 fw-medium" 
                                          (click)="completarCita(cita.id)"
                                          style="background: linear-gradient(135deg, #3498db 0%, #2980b9 100%); color: white;">
                                    <i class="fas fa-clipboard-check me-1"></i>Completar
                                  </button>
                                }
                                @if (cita.estado !== 'completada' && cita.estado !== 'cancelada') {
                                  <button class="btn btn-sm border-0 fw-medium" 
                                          (click)="cancelarCita(cita.id)"
                                          style="background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%); color: white;">
                                    <i class="fas fa-times me-1"></i>Cancelar
                                  </button>
                                }
                              </div>
                            </div>
                          </div>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              </div>

              <div class="row mt-4">
                <div class="col-12">
                  <div class="card border-0 shadow-sm">
                    <div class="card-header border-0 py-3" style="background: linear-gradient(135deg, #16a085 0%, #1abc9c 100%);">
                      <h5 class="mb-0 text-white"><i class="fas fa-chart-bar me-2"></i>Resumen de Citas</h5>
                    </div>
                    <div class="card-body">
                      <div class="row text-center">
                        <div class="col-md-3 mb-3">
                          <div class="card border-0 shadow-sm h-100">
                            <div class="card-body py-4" style="background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);">
                              <h4 class="text-white mb-1">{{ totalCitas() }}</h4>
                              <p class="mb-0 text-white opacity-90"><i class="fas fa-calendar me-1"></i>Total Citas</p>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-3 mb-3">
                          <div class="card border-0 shadow-sm h-100">
                            <div class="card-body py-4" style="background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);">
                              <h4 class="text-white mb-1">{{ citasPendientes() }}</h4>
                              <p class="mb-0 text-white opacity-90"><i class="fas fa-clock me-1"></i>Pendientes</p>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-3 mb-3">
                          <div class="card border-0 shadow-sm h-100">
                            <div class="card-body py-4" style="background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);">
                              <h4 class="text-white mb-1">{{ citasConfirmadas() }}</h4>
                              <p class="mb-0 text-white opacity-90"><i class="fas fa-check-circle me-1"></i>Confirmadas</p>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-3 mb-3">
                          <div class="card border-0 shadow-sm h-100">
                            <div class="card-body py-4" style="background: linear-gradient(135deg, #16a085 0%, #1abc9c 100%);">
                              <h4 class="text-white mb-1">{{ citasCompletadas() }}</h4>
                              <p class="mb-0 text-white opacity-90"><i class="fas fa-trophy me-1"></i>Completadas</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      border-radius: 12px;
    }
    
    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.1) !important;
    }
    
    .form-control, .form-select {
      border-radius: 8px;
      border: 1px solid #e0e0e0;
      transition: all 0.3s ease;
    }
    
    .form-control:focus, .form-select:focus {
      border-color: #27ae60;
      box-shadow: 0 0 0 0.2rem rgba(39, 174, 96, 0.25);
    }
    
    .btn {
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    
    .btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    
    .badge {
      font-size: 0.75em;
      padding: 0.35em 0.65em;
    }
    
    .card-header {
      border-radius: 12px 12px 0 0 !important;
    }
  `]
})
export class GestionCitasComponent implements OnInit {
  private veterinariaService = inject(VeterinariaService);
  private fb = inject(FormBuilder);

  formularioCita: FormGroup;
  
  mascotas = signal<Mascota[]>([]);
  citas = signal<Cita[]>([]);

  fechaMinima = signal(this.obtenerFechaMinima());

  mascotasDisponibles = computed(() => this.mascotas());
  totalCitas = computed(() => this.citas().length);
  citasPendientes = computed(() => this.citas().filter(c => c.estado === 'pendiente').length);
  citasConfirmadas = computed(() => this.citas().filter(c => c.estado === 'confirmada').length);
  citasCompletadas = computed(() => this.citas().filter(c => c.estado === 'completada').length);

  constructor() {
    this.formularioCita = this.fb.group({
      mascotaId: ['', Validators.required],
      fecha: ['', [Validators.required, this.validarFechaFutura]],
      hora: ['10:00', Validators.required],
      tipo: ['consulta', Validators.required],
      notas: ['']
    });
  }

  ngOnInit() {
    this.cargarMascotas();
    this.cargarCitas();
  }

  cargarMascotas() {
    this.veterinariaService.obtenerTodasMascotas().subscribe(mascotas => {
      this.mascotas.set(mascotas);
    });
  }

  cargarCitas() {
    this.veterinariaService.obtenerTodasCitas().subscribe(citas => {
      this.citas.set(citas);
    });
  }

  agendarCita() {
    if (this.formularioCita.valid) {
      const citaData = this.formularioCita.value;
      
      try {
        const cita = Cita.crear(
          Date.now(),
          citaData.mascotaId,
          new Date(citaData.fecha),
          citaData.hora,
          citaData.tipo,
          citaData.notas
        );

        this.veterinariaService.guardarCita(cita).subscribe({
          next: (citaGuardada) => {
            this.cargarCitas();
            this.formularioCita.reset({
              hora: '10:00',
              tipo: 'consulta'
            });
          },
          error: (error) => {
            console.error('Error agendando cita:', error);
          }
        });

      } catch (error: any) {
        console.error('Error creando cita:', error.message);
      }
    }
  }

  confirmarCita(citaId: number) {
    const cita = this.citas().find(c => c.id === citaId);
    if (cita) {
      cita.confirmar();
      this.actualizarCita(cita);
    }
  }

  completarCita(citaId: number) {
    const cita = this.citas().find(c => c.id === citaId);
    if (cita) {
      cita.completar();
      this.actualizarCita(cita);
    }
  }

  cancelarCita(citaId: number) {
    const cita = this.citas().find(c => c.id === citaId);
    if (cita) {
      cita.cancelar();
      this.actualizarCita(cita);
    }
  }

  actualizarCita(cita: Cita) {
    this.veterinariaService.guardarCita(cita).subscribe({
      next: () => {
        this.cargarCitas();
      },
      error: (error) => {
        console.error('Error actualizando cita:', error);
      }
    });
  }

  private obtenerFechaMinima(): string {
    const hoy = new Date();
    return hoy.toISOString().split('T')[0];
  }

  private validarFechaFutura(control: any) {
    const fechaSeleccionada = new Date(control.value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    if (fechaSeleccionada < hoy) {
      return { fechaPasada: true };
    }
    return null;
  }
}