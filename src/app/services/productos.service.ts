import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Miel de Ulmo',
      precio: 7990,
      descripcion: 'Miel natural del sur de Chile.',
      imagen: 'https://cdn.shopify.com/s/files/1/0274/8775/4178/products/miel-ulmo.jpg'
    },
    {
      id: 2,
      nombre: 'Aceite de Rosa Mosqueta',
      precio: 12990,
      descripcion: 'Aceite natural para el cuidado de la piel.',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Rosehip_oil.jpg'
    },
    {
      id: 3,
      nombre: 'Té de Hierbas',
      precio: 4990,
      descripcion: 'Mezcla de hierbas medicinales chilenas.',
      imagen: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Herbal_tea.jpg'
    }
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoPorId(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }
}