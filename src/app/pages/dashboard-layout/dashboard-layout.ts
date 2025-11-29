import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="flex h-screen bg-[#0d1117] text-white font-sans">
        
        <!-- SIDEBAR (Barra Lateral) -->
        <aside class="w-64 bg-[#161b22] border-r border-green-500/10 flex flex-col transition-all duration-300">
            
            <!-- Logo Sidebar -->
            <div class="h-16 flex items-center px-6 border-b border-green-500/10">
                <span class="text-2xl font-extrabold text-green-500 tracking-wider">MUEBLIX</span>
                <span class="text-xs text-gray-500 ml-2 font-mono">ADMIN</span>
            </div>
            
            <!-- Menú de Navegación -->
            <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
                
                <!-- Enlace: Inicio -->
                <a routerLink="." routerLinkActive="bg-green-500/10 text-green-400 border-l-4 border-green-500" 
                   [routerLinkActiveOptions]="{exact: true}"
                   class="flex items-center px-4 py-3 text-gray-400 hover:bg-[#1f2630] hover:text-white rounded-r-lg transition-all cursor-pointer group border-l-4 border-transparent">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 group-hover:text-green-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span class="font-medium">Resumen</span>
                </a>

                <!-- Enlace: Productos -->
                <a routerLink="productos" routerLinkActive="bg-green-500/10 text-green-400 border-l-4 border-green-500"
                   class="flex items-center px-4 py-3 text-gray-400 hover:bg-[#1f2630] hover:text-white rounded-r-lg transition-all cursor-pointer group border-l-4 border-transparent">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 group-hover:text-green-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span class="font-medium">Productos</span>
                </a>

            </nav>

            <!-- Perfil / Footer Sidebar -->
            <div class="p-4 border-t border-green-500/10 bg-[#0d1117]/50">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 to-emerald-700 flex items-center justify-center font-bold text-white shadow-lg">
                        A
                    </div>
                    <div>
                        <p class="text-sm font-bold text-white">Admin User</p>
                        <p class="text-xs text-gray-500">admin@mueblix.com</p>
                    </div>
                </div>
            </div>
        </aside>

        <!-- CONTENIDO PRINCIPAL -->
        <div class="flex-1 flex flex-col overflow-hidden">
            
            <!-- HEADER SUPERIOR -->
            <header class="h-16 bg-[#161b22] border-b border-green-500/10 flex items-center justify-between px-8 shadow-sm z-10">
                <h2 class="text-lg font-semibold text-gray-200">Panel de Control</h2>
                
                <button (click)="logout()" class="text-sm text-gray-400 hover:text-red-400 flex items-center gap-2 transition-colors">
                    <span>Cerrar Sesión</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
            </header>

            <!-- ÁREA DE CONTENIDO DINÁMICO (Aquí cambian las páginas) -->
            <main class="flex-1 overflow-x-hidden overflow-y-auto bg-[#0d1117] p-8">
                <!-- El router-outlet es donde se inyecta el componente DashboardHome o ProductsComponent -->
                <router-outlet></router-outlet>
            </main>

        </div>
    </div>
  `
})
export class DashboardLayoutComponent {
  constructor(private router: Router) {}

  logout() {
    // Volver a la pantalla de bienvenida
    this.router.navigate(['/']);
  }
}