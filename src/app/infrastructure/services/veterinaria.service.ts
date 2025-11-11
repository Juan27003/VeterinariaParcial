import { Injectable, signal, computed } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../../core/domain/entities/cliente.entity';
import { Mascota } from '../../core/domain/entities/mascota.entity';
import { Cita } from '../../core/domain/entities/cita.entity';
import { Historial } from '../../core/domain/entities/historial.entity';

@Injectable({
  providedIn: 'root'
})
export class VeterinariaService {
  private clientes = signal<Cliente[]>([]);
  private mascotas = signal<Mascota[]>([]);
  private citas = signal<Cita[]>([]);
  private historiales = signal<Historial[]>([]);

  clientes$ = computed(() => this.clientes());
  mascotas$ = computed(() => this.mascotas());
  citas$ = computed(() => this.citas());
  historiales$ = computed(() => this.historiales());

  obtenerTodosClientes(): Observable<Cliente[]> {
    return new Observable<Cliente[]>(subscriber => {
      subscriber.next(this.clientes());
      subscriber.complete();
    });
  }

  obtenerClientePorId(id: number): Observable<Cliente | null> {
    return new Observable<Cliente | null>(subscriber => {
      const cliente = this.clientes().find(c => c.id === id) || null;
      subscriber.next(cliente);
      subscriber.complete();
    });
  }

  obtenerClientePorEmail(email: string): Observable<Cliente | null> {
    return new Observable<Cliente | null>(subscriber => {
      const cliente = this.clientes().find(c => c.email === email) || null;
      subscriber.next(cliente);
      subscriber.complete();
    });
  }

  guardarCliente(cliente: Cliente): Observable<Cliente> {
    return new Observable<Cliente>(subscriber => {
      const clientesActuales = this.clientes();
      const index = clientesActuales.findIndex(c => c.id === cliente.id);
      
      let nuevosClientes: Cliente[];
      if (index >= 0) {
        nuevosClientes = [...clientesActuales];
        nuevosClientes[index] = cliente;
      } else {
        nuevosClientes = [...clientesActuales, cliente];
      }
      
      this.clientes.set(nuevosClientes);
      subscriber.next(cliente);
      subscriber.complete();
    });
  }

  eliminarCliente(id: number): Observable<void> {
    return new Observable<void>(subscriber => {
      this.clientes.set(this.clientes().filter(c => c.id !== id));
      subscriber.next();
      subscriber.complete();
    });
  }

  obtenerMascotasPorCliente(clienteId: number): Observable<Mascota[]> {
    return new Observable<Mascota[]>(subscriber => {
      const mascotasCliente = this.mascotas().filter(m => m.clienteId === clienteId);
      subscriber.next(mascotasCliente);
      subscriber.complete();
    });
  }

  obtenerMascotaPorId(id: number): Observable<Mascota | null> {
    return new Observable<Mascota | null>(subscriber => {
      const mascota = this.mascotas().find(m => m.id === id) || null;
      subscriber.next(mascota);
      subscriber.complete();
    });
  }

  obtenerTodasMascotas(): Observable<Mascota[]> {
    return new Observable<Mascota[]>(subscriber => {
      subscriber.next(this.mascotas());
      subscriber.complete();
    });
  }

  guardarMascota(mascota: Mascota): Observable<Mascota> {
    return new Observable<Mascota>(subscriber => {
      const mascotasActuales = this.mascotas();
      const index = mascotasActuales.findIndex(m => m.id === mascota.id);
      
      let nuevasMascotas: Mascota[];
      if (index >= 0) {
        nuevasMascotas = [...mascotasActuales];
        nuevasMascotas[index] = mascota;
      } else {
        nuevasMascotas = [...mascotasActuales, mascota];
      }
      
      this.mascotas.set(nuevasMascotas);
      subscriber.next(mascota);
      subscriber.complete();
    });
  }

  eliminarMascota(id: number): Observable<void> {
    return new Observable<void>(subscriber => {
      this.mascotas.set(this.mascotas().filter(m => m.id !== id));
      subscriber.next();
      subscriber.complete();
    });
  }

  obtenerTodasCitas(): Observable<Cita[]> {
    return new Observable<Cita[]>(subscriber => {
      subscriber.next(this.citas());
      subscriber.complete();
    });
  }

  obtenerCitasPorMascota(mascotaId: number): Observable<Cita[]> {
    return new Observable<Cita[]>(subscriber => {
      const citasMascota = this.citas().filter(c => c.mascotaId === mascotaId);
      subscriber.next(citasMascota);
      subscriber.complete();
    });
  }

  obtenerCitasPorFecha(fecha: Date): Observable<Cita[]> {
    return new Observable<Cita[]>(subscriber => {
      const citasFecha = this.citas().filter(c => 
        c.fecha.toDateString() === fecha.toDateString()
      );
      subscriber.next(citasFecha);
      subscriber.complete();
    });
  }

  guardarCita(cita: Cita): Observable<Cita> {
    return new Observable<Cita>(subscriber => {
      const citasActuales = this.citas();
      const index = citasActuales.findIndex(c => c.id === cita.id);
      
      let nuevasCitas: Cita[];
      if (index >= 0) {
        nuevasCitas = [...citasActuales];
        nuevasCitas[index] = cita;
      } else {
        nuevasCitas = [...citasActuales, cita];
      }
      
      this.citas.set(nuevasCitas);
      subscriber.next(cita);
      subscriber.complete();
    });
  }

  eliminarCita(id: number): Observable<void> {
    return new Observable<void>(subscriber => {
      this.citas.set(this.citas().filter(c => c.id !== id));
      subscriber.next();
      subscriber.complete();
    });
  }

  // Métodos de Historial
  obtenerHistorialPorMascota(mascotaId: number): Observable<Historial[]> {
    return new Observable<Historial[]>(subscriber => {
      const historialMascota = this.historiales().filter(h => h.mascotaId === mascotaId);
      subscriber.next(historialMascota);
      subscriber.complete();
    });
  }

  obtenerTodosHistoriales(): Observable<Historial[]> {
    return new Observable<Historial[]>(subscriber => {
      subscriber.next(this.historiales());
      subscriber.complete();
    });
  }

  guardarHistorial(historial: Historial): Observable<Historial> {
    return new Observable<Historial>(subscriber => {
      const historialesActuales = this.historiales();
      const index = historialesActuales.findIndex(h => h.id === historial.id);
      
      let nuevosHistoriales: Historial[];
      if (index >= 0) {
        nuevosHistoriales = [...historialesActuales];
        nuevosHistoriales[index] = historial;
      } else {
        nuevosHistoriales = [...historialesActuales, historial];
      }
      
      this.historiales.set(nuevosHistoriales);
      subscriber.next(historial);
      subscriber.complete();
    });
  }

  eliminarHistorial(id: number): Observable<void> {
    return new Observable<void>(subscriber => {
      this.historiales.set(this.historiales().filter(h => h.id !== id));
      subscriber.next();
      subscriber.complete();
    });
  }
}