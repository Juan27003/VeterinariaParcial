import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistroMascotasComponent } from './features/mascotas/registro-mascotas.component';
import { GestionCitasComponent } from './features/citas/gestion-citas.component';
import { HistorialMascotasComponent } from './features/historial/historial-mascotas.component';
import { CalendarioCitasComponent } from './features/citas/calendario-citas.component'; // AÑADE ESTA IMPORTACIÓN
import { VeterinariaService } from './infrastructure/services/veterinaria.service';
import { COLORS } from './shared/utils/colors.constants';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RegistroMascotasComponent, 
    GestionCitasComponent, 
    HistorialMascotasComponent,
    CalendarioCitasComponent
  ],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark shadow" [style.background]="COLORS.primary.gradient">
      <div class="container">
        <a class="navbar-brand fw-bold d-flex align-items-center py-2" href="#">
          <img src="./assets/images/logo.png" 
               alt="Logo Veterinaria" 
               height="60"
               class="d-inline-block align-top"
               style="border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);"
               onerror="this.style.display='none'">
        </a>
        
        <div class="navbar-nav mx-auto">
          <a class="nav-link text-center" href="#" (click)="seccionActiva = 'registro'; $event.preventDefault()" 
             [class.active]="seccionActiva === 'registro'"
             [style.background]="seccionActiva === 'registro' ? 'rgba(255,255,255,0.2)' : ''">
            <span class="fw-semibold">Registro</span>
          </a>
          <a class="nav-link text-center" href="#" (click)="seccionActiva = 'citas'; $event.preventDefault()" 
             [class.active]="seccionActiva === 'citas'"
             [style.background]="seccionActiva === 'citas' ? 'rgba(255,255,255,0.2)' : ''">
            <span class="fw-semibold">Citas</span>
          </a>
          <a class="nav-link text-center" href="#" (click)="seccionActiva = 'historial'; $event.preventDefault()" 
             [class.active]="seccionActiva === 'historial'"
             [style.background]="seccionActiva === 'historial' ? 'rgba(255,255,255,0.2)' : ''">
            <span class="fw-semibold">Historial</span>
          </a>
          <a class="nav-link text-center" href="#" (click)="seccionActiva = 'calendario'; $event.preventDefault()" 
             [class.active]="seccionActiva === 'calendario'"
             [style.background]="seccionActiva === 'calendario' ? 'rgba(255,255,255,0.2)' : ''">
            <span class="fw-semibold">Calendario</span>
          </a>
        </div>

        <div class="navbar-brand" style="width: 60px; height: 60px; visibility: hidden;">
        </div>
      </div>
    </nav>

    <main class="container-fluid" [style.background]="COLORS.background.light" style="min-height: 100vh;">
      @if (seccionActiva === 'registro') {
        <app-registro-mascotas></app-registro-mascotas>
      }
      
      @if (seccionActiva === 'citas') {
        <app-gestion-citas></app-gestion-citas>
      }
      
      @if (seccionActiva === 'historial') {
        <app-historial-mascotas></app-historial-mascotas>
      }
      
      @if (seccionActiva === 'calendario') {
        <app-calendario-citas></app-calendario-citas>
      }
    </main>

    <footer class="text-white py-4" [style.background]="COLORS.primary.dark">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start">
            <div class="d-flex align-items-center justify-content-center justify-content-md-start">
              <img src="./assets/images/logo.png" 
                   alt="Logo Veterinaria" 
                   height="40"
                   class="d-inline-block me-3"
                   style="border-radius: 8px;"
                   onerror="this.style.display='none'">
              <span class="fw-semibold fs-5">Sistema de Gestión Veterinaria</span>
            </div>
          </div>
          <div class="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <p class="mb-0 text-light opacity-75">Desarrollado con Angular & Bootstrap</p>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .nav-link {
      color: rgba(255,255,255,0.9) !important;
      font-weight: 500;
      padding: 0.75rem 1.5rem !important;
      border-radius: 0.5rem;
      margin: 0 0.5rem;
      transition: all 0.3s ease;
      font-size: 1.1rem;
      min-width: 120px;
    }
    
    .nav-link:hover {
      color: white !important;
      background-color: rgba(255,255,255,0.2) !important;
      transform: translateY(-2px);
    }
    
    .nav-link.active {
      color: white !important;
      background-color: rgba(255,255,255,0.3) !important;
      font-weight: 600;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .navbar-brand img {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .navbar-brand:hover img {
      transform: scale(1.05);
      box-shadow: 0 6px 12px rgba(0,0,0,0.25);
    }

    .navbar-nav.mx-auto {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  `]
})
export class App implements OnInit {
  private veterinariaService = inject(VeterinariaService);
  
  seccionActiva = 'registro';
  COLORS = COLORS;

  ngOnInit() {

  }
}