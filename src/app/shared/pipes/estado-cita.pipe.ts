import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoCita',
  standalone: true
})
export class EstadoCitaPipe implements PipeTransform {
  transform(value: string): string {
    const estados: { [key: string]: string } = {
      'pendiente': '⏳ Pendiente',
      'confirmada': '✅ Confirmada', 
      'completada': '✔️ Completada',
      'cancelada': '❌ Cancelada'
    };
    
    return estados[value] || value;
  }
}