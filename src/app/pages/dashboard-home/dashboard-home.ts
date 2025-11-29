import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Título de la sección -->
    <div class="mb-8">
        <h1 class="text-3xl font-bold text-white mb-2">Bienvenido de nuevo, Admin</h1>
        <p class="text-gray-400">Aquí tienes lo que está pasando en tu tienda hoy.</p>
    </div>
<!-- Falta hacerlo funcional ya que esto es solo visual
    si no quieres poner una tarjeta solo quitala XD -->
    <!-- 1. GRID DE TARJETAS (Métricas Clave) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <!-- Tarjeta 1: Ingresos Totales (Existente) -->
        <div class="bg-[#161b22] p-6 rounded-2xl border border-green-500/10 shadow-lg hover:border-green-500/30 transition-all group">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-gray-400 text-sm font-medium mb-1">Ingresos Totales (Mes)</p>
                    <h3 class="text-3xl font-bold text-white group-hover:text-green-400 transition-colors">$24,500</h3>
                </div>
                <div class="p-2 bg-green-500/10 rounded-lg text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            </div>
            <div class="flex items-center text-sm">
                <span class="text-green-500 font-bold flex items-center">
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M12 7l-5 5h10l-5-5z" clip-rule="evenodd"></path></svg>
                    +18%
                </span>
                <span class="text-gray-500 ml-2">vs mes anterior</span>
            </div>
        </div>

        <!-- Tarjeta 2: Pedidos Activos -->
        <div class="bg-[#161b22] p-6 rounded-2xl border border-green-500/10 shadow-lg hover:border-green-500/30 transition-all">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-gray-400 text-sm font-medium mb-1">Pedidos Activos</p>
                    <h3 class="text-3xl font-bold text-white">12</h3>
                </div>
                <div class="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
            </div>
            <span class="text-gray-500 text-sm">4 pendientes de envío</span>
        </div>

        <!-- Tarjeta 3: Clientes Nuevos -->
        <div class="bg-[#161b22] p-6 rounded-2xl border border-green-500/10 shadow-lg hover:border-green-500/30 transition-all">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-gray-400 text-sm font-medium mb-1">Clientes Nuevos</p>
                    <h3 class="text-3xl font-bold text-white">34</h3>
                </div>
                <div class="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                </div>
            </div>
            <span class="text-gray-500 text-sm">En los últimos 7 días</span>
        </div>
        
        <!-- Tarjeta 4: Resumen de Stock -->
        <div class="bg-[#161b22] p-6 rounded-2xl border border-green-500/10 shadow-lg hover:border-green-500/30 transition-all">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-gray-400 text-sm font-medium mb-1">Stock Total en Almacén</p>
                    <h3 class="text-3xl font-bold text-white">1,452</h3>
                </div>
                <div class="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                </div>
            </div>
            <span class="text-gray-500 text-sm">Unidades disponibles en todas las bodegas</span>
        </div>
    </div>
    
    <!-- 2. PRODUCTOS AGOTADOS (Alerta Crítica) y TABLA DE VENTAS -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- Columna 1: Alerta de Stock Agotado -->
        <div class="lg:col-span-1 bg-[#161b22] p-6 rounded-2xl border border-red-500/20 shadow-xl">
            <div class="flex items-center mb-4">
                <div class="p-2 bg-red-500/10 rounded-lg text-red-400 mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h2 class="text-xl font-bold text-red-400">¡Alerta de Stock!</h2>
            </div>
            
            <p class="text-sm text-gray-400 mb-4">
                Productos con 0 unidades en inventario. ¡Actúa rápido para no perder ventas!
            </p>

            <ul class="space-y-3">
                <li class="flex justify-between items-center text-gray-300 border-b border-gray-700 pb-2 last:border-b-0">
                    <span>Sillón Modular Gris Oslo</span>
                    <span class="text-red-500 font-bold">0 unid.</span>
                </li>
                <li class="flex justify-between items-center text-gray-300 border-b border-gray-700 pb-2 last:border-b-0">
                    <span>Mesa Auxiliar Cobre Giza</span>
                    <span class="text-red-500 font-bold">0 unid.</span>
                </li>
            </ul>
            
            <button class="mt-4 w-full text-center text-sm font-semibold text-green-400 hover:text-green-500 transition">
                Ver todos los agotados &rarr;
            </button>
        </div>

        <!-- Columna 2/3: Productos Más Vendidos -->
        <div class="lg:col-span-2 bg-[#161b22] p-6 rounded-2xl border border-green-500/10 shadow-xl">
            <h2 class="text-xl font-bold text-white mb-4">Top 5 Productos Más Vendidos</h2>
            <p class="text-gray-400 text-sm mb-6">Basado en las ventas del último trimestre.</p>

            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-700">
                    <thead class="bg-[#1f2630]">
                        <tr>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider rounded-tl-lg">
                                Producto
                            </th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                                SKU
                            </th>
                            <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                                Unidades Vendidas
                            </th>
                            <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider rounded-tr-lg">
                                Ingreso
                            </th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-800">
                        <!-- Fila 1 -->
                        <tr class="hover:bg-[#1f2630] transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">Sillón Nórdico Piel</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">MBLX-101A</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-green-400">158</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-right text-white">$15,800</td>
                        </tr>
                        <!-- Fila 2 -->
                        <tr class="hover:bg-[#1f2630] transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">Mesa Comedor Industrial</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">MBLX-205B</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-green-400">132</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-white">$19,800</td>
                        </tr>
                        <!-- Fila 3 -->
                        <tr class="hover:bg-[#1f2630] transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">Lámpara Colgante Viena</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">MBLX-503X</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-green-400">110</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-white">$4,400</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
        </div>
    </div>
  `,
  styles: []
})
export class DashboardHomeComponent {}