import { Directive, ElementRef, Input, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appResaltarCita]',
  standalone: true
})
export class ResaltarCitaDirective implements OnInit {
  private el = inject(ElementRef);

  @Input() appResaltarCita: string = '';
  @Input() tipoResaltado: 'tipo' | 'estado' = 'tipo';

  ngOnInit() {
    this.aplicarEstilos();
  }

  private aplicarEstilos() {
    const estilos = this.obtenerEstilos();
    if (estilos) {
      Object.assign(this.el.nativeElement.style, estilos);
    }
  }

  private obtenerEstilos(): any {
    if (this.tipoResaltado === 'tipo') {
      return this.estilosPorTipo();
    } else {
      return this.estilosPorEstado();
    }
  }

  private estilosPorTipo(): any {
    const estilos: { [key: string]: any } = {
      'consulta': {
        'border-left': '4px solid #0d6efd',
        'background-color': '#d1ecf1'
      },
      'vacunación': {
        'border-left': '4px solid #198754', 
        'background-color': '#d1f2eb'
      },
      'cirugía': {
        'border-left': '4px solid #6f42c1',
        'background-color': '#e2e3f3'
      },
      'emergencia': {
        'border-left': '4px solid #dc3545',
        'background-color': '#f8d7da'
      }
    };
    
    return estilos[this.appResaltarCita];
  }

  private estilosPorEstado(): any {
    const estilos: { [key: string]: any } = {
      'pendiente': {
        'border-left': '4px solid #ffc107',
        'background-color': '#fff3cd'
      },
      'confirmada': {
        'border-left': '4px solid #198754',
        'background-color': '#d1f2eb'
      },
      'completada': {
        'border-left': '4px solid #6c757d',
        'background-color': '#f8f9fa'
      },
      'cancelada': {
        'border-left': '4px solid #dc3545', 
        'background-color': '#f8d7da'
      }
    };
    
    return estilos[this.appResaltarCita];
  }
}