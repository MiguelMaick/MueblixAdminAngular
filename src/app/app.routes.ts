import { Routes } from '@angular/router';
import { WelcomeComponent } from './pages/welcome/welcome';
import { DashboardLayoutComponent } from './pages/dashboard-layout/dashboard-layout';
import { DashboardHomeComponent } from './pages/dashboard-home/dashboard-home';
import { ProductsComponent } from './pages/products/products'; 

export const routes: Routes = [
    { path: '', component: WelcomeComponent },

    { 
        path: 'dashboard', 
        component: DashboardLayoutComponent,
        children: [
            // Resumen (Home)
            { 
                path: '', 
                component: DashboardHomeComponent 
            },
            
            // Gestión de Productos
            { 
                path: 'productos', 
                component: ProductsComponent 
            },
        ]
    },

    { path: '**', redirectTo: '' }
];