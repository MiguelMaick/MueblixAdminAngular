import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Contenedor Principal (Fondo oscuro) -->
    <div class="min-h-screen flex items-center justify-center bg-[#0d1117] text-white p-4">
      
      <!-- Tarjeta -->
      <div class="bg-[#161b22] p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-lg w-full 
                  border border-green-500/20 hover:border-green-500/50 transition-all duration-500">
        
        <!-- Logo o Título -->
        <h1 class="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 mb-6">
          MUEBLIX
        </h1>
        
        <h2 class="text-2xl font-bold text-gray-200 mb-4">
          Dashboard Administrativo
        </h2>
        
        <p class="text-gray-400 mb-10 text-lg">
          Gestiona tu inventario y ventas desde un solo lugar.
        </p>
        
        <!-- Botón de Acción -->
        <button 
          (click)="goToDashboard()"
          class="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-4 rounded-xl 
                 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)]
                 transition-all duration-300 transform hover:-translate-y-1 uppercase tracking-widest"
        >
          Ingresar al Sistema
        </button>

      </div>
      
      <!-- Decoración de fondo (Opcional) -->
      <div class="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
          <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

    </div>
  `,
  styles: []
})
export class WelcomeComponent {

  constructor(private router: Router) {}

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}