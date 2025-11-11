import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { VeterinariaService } from '../../infrastructure/services/veterinaria.service';
import { Mascota } from '../../core/domain/entities/mascota.entity';
import { Cita } from '../../core/domain/entities/cita.entity';
import { FormatoFechaPipe } from '../../shared/pipes/formato-fecha.pipe';
import { TipoCitaPipe } from '../../shared/pipes/tipo-cita.pipe';
import { COLORS } from '../../shared/utils/colors.constants';

@Component({
  selector: 'app-calendario-citas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormatoFechaPipe, TipoCitaPipe],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card border-0 shadow-lg" style="border-radius: 15px;">
            <div class="card-header text-white py-3" 
                 [style.background]="COLORS.primary.gradient"
                 style="border-radius: 15px 15px 0 0;">
              <div class="d-flex justify-content-between align-items-center">
                <h3 class="mb-0">Calendario de Citas</h3>
                <div class="d-flex gap-2">
                  <button class="btn btn-light btn-sm" (click)="mesAnterior()">
                    ‹
                  </button>
                  <span class="fw-bold text-dark bg-white px-3 py-1 rounded">
                    {{ mesActual() }} {{ anoActual() }}
                  </span>
                  <button class="btn btn-light btn-sm" (click)="mesSiguiente()">
                    ›
                  </button>
                </div>
              </div>
            </div>
            <div class="card-body">
              
              <div class="calendar-header mb-3">
                <div class="row text-center fw-bold">
                  <div class="col p-2 border" *ngFor="let dia of ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']">
                    {{ dia }}
                  </div>
                </div>
              </div>

              <div class="calendar-grid">
                <div class="row" *ngFor="let semana of semanasDelMes()">
                  <div class="col p-2 border calendar-day" 
                       *ngFor="let dia of semana"
                       [class.text-muted]="!dia.esDelMes"
                       [class.bg-light]="!dia.esDelMes"
                       [class.hoy]="dia.esHoy"
                       (click)="seleccionarDia(dia)"
                       style="min-height: 120px; cursor: pointer; transition: all 0.2s;">

                    <div class="d-flex justify-content-between align-items-start mb-1">
                      <span [class.fw-bold]="dia.esHoy" 
                            [class.text-primary]="dia.esHoy">
                        {{ dia.numero }}
                      </span>
                      <small class="badge bg-primary" *ngIf="dia.citas.length > 0">
                        {{ dia.citas.length }}
                      </small>
                    </div>

                    <div class="citas-del-dia">
                      <div *ngFor="let cita of dia.citas.slice(0, 2)" 
                           class="cita-item small text-white p-1 mb-1 rounded"
                           [style.background]="getColorTipoCita(cita.tipo)"
                           (click)="$event.stopPropagation(); verCita(cita)"
                           style="cursor: pointer; font-size: 0.7rem;">
                        <div class="fw-bold">{{ cita.hora }}</div>
                        <div class="truncate">{{ cita.tipo | tipoCita }}</div>
                      </div>
                      <div *ngIf="dia.citas.length > 2" class="text-center">
                        <small class="text-muted">+{{ dia.citas.length - 2 }} más</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div class="modal fade" [class.show]="mostrarModal()" [style.display]="mostrarModal() ? 'block' : 'none'">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Agendar Nueva Cita</h5>
              <button type="button" class="btn-close" (click)="cerrarModal()"></button>
            </div>
            <div class="modal-body">
              <form [formGroup]="formularioCita">
                <div class="mb-3">
                  <label class="form-label">Fecha seleccionada</label>
                  <input type="text" class="form-control" [value]="diaSeleccionado()?.fecha | formatoFecha" disabled>
                </div>
                <div class="mb-3">
                  <label class="form-label">Mascota</label>
                  <select class="form-select" formControlName="mascotaId">
                    <option value="">Seleccionar mascota</option>
                    <option *ngFor="let mascota of mascotas()" [value]="mascota.id">
                      {{ mascota.nombre }} - {{ mascota.especie }}
                    </option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label">Hora</label>
                  <select class="form-select" formControlName="hora">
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
                <div class="mb-3">
                  <label class="form-label">Tipo de Cita</label>
                  <select class="form-select" formControlName="tipo">
                    <option value="consulta">Consulta General</option>
                    <option value="vacunación">Vacunación</option>
                    <option value="cirugía">Cirugía</option>
                    <option value="emergencia">Emergencia</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label">Notas</label>
                  <textarea class="form-control" formControlName="notas" rows="3"></textarea>
                </div>
              </form>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" (click)="cerrarModal()">Cancelar</button>
              <button type="button" class="btn btn-primary" 
                      (click)="agendarCita()"
                      [disabled]="formularioCita.invalid">
                Agendar Cita
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calendar-day:hover {
      background-color: #f8f9fa;
      transform: scale(1.02);
    }
    .hoy {
      background-color: #e3f2fd !important;
    }
    .cita-item:hover {
      opacity: 0.8;
    }
    .truncate {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .modal {
      background-color: rgba(0,0,0,0.5);
    }
  `]
})
export class CalendarioCitasComponent {
  private veterinariaService = inject(VeterinariaService);
  private fb = inject(FormBuilder);

  fechaActual = signal(new Date());
  mostrarModal = signal(false);
  diaSeleccionado = signal<any>(null);

  mascotas = signal<Mascota[]>([]);
  citas = signal<Cita[]>([]);

  formularioCita: FormGroup;

  COLORS = COLORS;

  mesActual = computed(() => {
    return this.fechaActual().toLocaleDateString('es-ES', { month: 'long' });
  });

  anoActual = computed(() => {
    return this.fechaActual().getFullYear();
  });

  semanasDelMes = computed(() => {
    const year = this.fechaActual().getFullYear();
    const month = this.fechaActual().getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const semanas = [];
    let semana = [];
    
    const primerDiaSemana = firstDay.getDay();
    for (let i = primerDiaSemana - 1; i >= 0; i--) {
      const fecha = new Date(year, month, -i);
      semana.push(this.crearDiaCalendario(fecha, false));
    }
    
    for (let dia = 1; dia <= lastDay.getDate(); dia++) {
      const fecha = new Date(year, month, dia);
      semana.push(this.crearDiaCalendario(fecha, true));
      
      if (fecha.getDay() === 6 || dia === lastDay.getDate()) {
        semanas.push([...semana]);
        semana = [];
      }
    }
    
    if (semana.length > 0) {
      let dia = 1;
      while (semana.length < 7) {
        const fecha = new Date(year, month + 1, dia++);
        semana.push(this.crearDiaCalendario(fecha, false));
      }
      semanas.push(semana);
    }
    
    return semanas;
  });

  constructor() {
    this.formularioCita = this.fb.group({
      mascotaId: ['', Validators.required],
      hora: ['10:00', Validators.required],
      tipo: ['consulta', Validators.required],
      notas: ['']
    });
  }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.veterinariaService.obtenerTodasMascotas().subscribe(mascotas => {
      this.mascotas.set(mascotas);
    });
    
    this.veterinariaService.obtenerTodasCitas().subscribe(citas => {
      this.citas.set(citas);
    });
  }

  crearDiaCalendario(fecha: Date, esDelMes: boolean) {
    const hoy = new Date();
    const esHoy = fecha.toDateString() === hoy.toDateString();
    
   const citasDelDia = this.citas().filter(cita => 
  cita.fecha.toDateString() === fecha.toDateString() && 
  cita.estado !== 'cancelada'
    );

    return {
      fecha,
      numero: fecha.getDate(),
      esDelMes,
      esHoy,
      citas: citasDelDia
    };
  }

  getColorTipoCita(tipo: string): string {
    const colores = {
      'consulta': COLORS.appointment.consulta,
      'vacunación': COLORS.appointment.vacunación,
      'cirugía': COLORS.appointment.cirugía,
      'emergencia': COLORS.appointment.emergencia
    };
    return COLORS.primary.main;
  }

  mesAnterior() {
    const nuevaFecha = new Date(this.fechaActual());
    nuevaFecha.setMonth(nuevaFecha.getMonth() - 1);
    this.fechaActual.set(nuevaFecha);
  }

  mesSiguiente() {
    const nuevaFecha = new Date(this.fechaActual());
    nuevaFecha.setMonth(nuevaFecha.getMonth() + 1);
    this.fechaActual.set(nuevaFecha);
  }

  seleccionarDia(dia: any) {
    if (dia.esDelMes) {
      this.diaSeleccionado.set(dia);
      this.mostrarModal.set(true);
    }
  }

  verCita(cita: Cita) {
    console.log('Ver cita:', cita);
    alert(`Cita: ${cita.tipo} - ${cita.hora}\nMascota ID: ${cita.mascotaId}`);
  }

  agendarCita() {
    if (this.formularioCita.valid && this.diaSeleccionado()) {
      const citaData = this.formularioCita.value;
      
      try {
        const cita = Cita.crear(
          Date.now(),
          citaData.mascotaId,
          new Date(this.diaSeleccionado().fecha),
          citaData.hora,
          citaData.tipo,
          citaData.notas
        );

        this.veterinariaService.guardarCita(cita).subscribe({
          next: () => {
            this.cargarDatos();
            this.cerrarModal();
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

  cerrarModal() {
    this.mostrarModal.set(false);
    this.formularioCita.reset({
      hora: '10:00',
      tipo: 'consulta'
    });
  }
}