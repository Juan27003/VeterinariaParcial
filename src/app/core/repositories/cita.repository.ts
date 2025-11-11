import { Observable } from 'rxjs';
import { Cita } from '../domain/entities/cita.entity';

export interface CitaRepository {
  obtenerTodas(): Observable<Cita[]>;
  obtenerPorMascota(mascotaId: number): Observable<Cita[]>;
  obtenerPorFecha(fecha: Date): Observable<Cita[]>;
  guardar(cita: Cita): Observable<Cita>;
  eliminar(id: number): Observable<void>;
}