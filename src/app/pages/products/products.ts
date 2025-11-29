import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel y Two-way data binding

// Define la estructura de datos del producto para tipado
interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  images: string[];
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importamos FormsModule
  templateUrl: './products.html',
})
export class ProductsComponent {
  
  // Estado para el Modal
  isModalOpen = signal(false);
  isEditing = signal(false);

  // Producto actual para el formulario (inicializado con valores vacíos)
  // Inicializamos el campo 'images' como un array vacío
  currentProduct: Product = { id: 0, name: '', sku: '', price: 0, stock: 0, images: [] };

  // Helper para generar URLs de placeholders
  private generatePlaceholderUrls(name: string): string[] {
    const seed = name.replace(/\s/g, '').toLowerCase().substring(0, 5);
    // Usamos Placehold.co para generar 5 URLs de imágenes de 64x64 con un color de fondo diferente
    return [
      `https://placehold.co/64x64/0f332c/ffffff?text=${seed}-1`,
      `https://placehold.co/64x64/2c0f33/ffffff?text=${seed}-2`,
      `https://placehold.co/64x64/332c0f/ffffff?text=${seed}-3`,
      `https://placehold.co/64x64/0f2c33/ffffff?text=${seed}-4`,
      `https://placehold.co/64x64/330f2c/ffffff?text=${seed}-5`,
    ].slice(0, 5); // Aseguramos que solo sean 5
  }

  // Datos de ejemplo
  products = signal<Product[]>([
    { 
      id: 1, 
      name: 'Sofá Modular Gris', 
      sku: 'SFM-001', 
      price: 12500.00, 
      stock: 5, 
      images: this.generatePlaceholderUrls('Sofá Modular Gris')
    },
    { 
      id: 2, 
      name: 'Silla de Comedor Nórdica', 
      sku: 'SCN-005', 
      price: 1500.00, 
      stock: 45, 
      images: this.generatePlaceholderUrls('Silla de Comedor Nórdica')
    },
    { 
      id: 3, 
      name: 'Mesa Auxiliar de Roble', 
      sku: 'MAR-012', 
      price: 4200.00, 
      stock: 15, 
      images: this.generatePlaceholderUrls('Mesa Auxiliar de Roble')
    },
    { 
      id: 4, 
      name: 'Estantería Industrial', 
      sku: 'ESI-008', 
      price: 8900.00, 
      stock: 8, 
      images: this.generatePlaceholderUrls('Estantería Industrial')
    },
  ]);

  searchTerm: string = '';
  filteredProducts = signal(this.products());

  constructor() {
    this.filterProducts(); // Inicializar la lista filtrada
  }

  // Lógica para filtrar productos
  filterProducts() {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredProducts.set(this.products());
      return;
    }
    
    const filtered = this.products().filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.sku.toLowerCase().includes(term)
    );
    this.filteredProducts.set(filtered);
  }

  // Abre el modal de edición/creación
  openEditModal(productId: number | null) {
    if (productId === null) {
      // Modo: Añadir Nuevo Producto
      this.isEditing.set(false);
      // Reinicia el formulario con valores por defecto, incluyendo images: []
      this.currentProduct = { id: Date.now(), name: '', sku: '', price: 0, stock: 0, images: [] };
    } else {
      // Modo: Editar Producto Existente (Lógica de ejemplo)
      this.isEditing.set(true);
      const productToEdit = this.products().find(p => p.id === productId);
      if (productToEdit) {
        // Clonamos el objeto para evitar modificar el original directamente
        this.currentProduct = { ...productToEdit };
      }
    }
    this.isModalOpen.set(true);
  }

  // Simula el guardado de un producto
  saveProduct() {
    const product = this.currentProduct;

    // Lógica para manejar el campo de texto de URLs en el modal (separadas por coma o línea nueva)
    // Aquí, asumimos que 'currentProduct.images' se está manejando con un textarea en el HTML
    // Si estás usando un campo de texto simple para simular, podrías tener que parsear la cadena:
    // product.images = (product as any).imageInput.split(',').map(url => url.trim()).filter(url => url);
    
    // Como el `currentProduct.images` se llena con las URLs originales al editar, 
    // lo mantendremos así. Si el usuario ingresa texto en el modal, esa lógica
    // de parsing debe ocurrir aquí (ver HTML para cómo se maneja el input).
    // Alch no se si navarro quiere que sean archivos y no imagenes por url
    // Lo mas sensillo es usar urls, pero si quiere archivos, habria que cambiar la logica.

    if (this.isEditing()) {
      // Lógica de Edición
      this.products.update(currentProducts => 
        currentProducts.map(p => (p.id === product.id ? product : p))
      );
      console.log(`Producto Editado:`, product);
    } else {
      // Lógica de Adición: Si las imágenes están vacías, generamos placeholders para la visualización inicial
      if (product.images.length === 0) {
        product.images = this.generatePlaceholderUrls(product.name || 'new-product');
      }
      this.products.update(currentProducts => [...currentProducts, product]);
      console.log(`Producto Añadido:`, product);
    }

    // Cerrar modal y refrescar la lista
    this.isModalOpen.set(false);
    this.filterProducts();
  }

  // Eliminar producto
  deleteProduct(productId: number) {
    console.log(`Intentando eliminar producto ID: ${productId}`);
    // Aquí iría la lógica para eliminar el producto después de una confirmación
    this.products.update(currentProducts => currentProducts.filter(p => p.id !== productId));
    this.filterProducts(); // Refrescar la lista después de la eliminación
  }

  // Función para manejar el textarea de imágenes en el modal
  // Convierte el string de URLs separadas por línea en un array de strings
  handleImageInput(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;
    const urls = textarea.value
      .split('\n') // Separar por saltos de línea
      .map(url => url.trim())
      .filter(url => url.length > 0);
    
    this.currentProduct.images = urls;
  }
}