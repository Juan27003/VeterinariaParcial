import { Observable } from 'rxjs';
import { Mascota } from '../domain/entities/mascota.entity';

export interface MascotaRepository {
  obtenerPorCliente(clienteId: number): Observable<Mascota[]>;
  obtenerPorId(id: number): Observable<Mascota | null>;
  guardar(mascota: Mascota): Observable<Mascota>;
  eliminar(id: number): Observable<void>;
}