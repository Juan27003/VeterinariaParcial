import { Observable } from 'rxjs';
import { Cliente } from '../domain/entities/cliente.entity';

export interface ClienteRepository {
  obtenerTodos(): Observable<Cliente[]>;
  obtenerPorId(id: number): Observable<Cliente | null>;
  guardar(cliente: Cliente): Observable<Cliente>;
  eliminar(id: number): Observable<void>;
  obtenerPorEmail(email: string): Observable<Cliente | null>;
}