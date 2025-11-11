import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tipoCita',
  standalone: true
})
export class TipoCitaPipe implements PipeTransform {
  transform(value: string): string {
    const tipos: { [key: string]: string } = {
      'consulta': '🩺 Consulta General',
      'vacunación': '💉 Vacunación',
      'cirugía': '🔪 Cirugía',
      'emergencia': '🚨 Emergencia'
    };
    
    return tipos[value] || value;
  }
}