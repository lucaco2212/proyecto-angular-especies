import { Injectable } from '@angular/core';
import { CarritoItem } from '../models/carrito-item';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private items: CarritoItem[] = [];

  obtenerCarrito(): CarritoItem[] {
    return this.items;
  }

  agregarProducto(producto: any) {

    const itemExistente = this.items.find(i => i.nombre === producto.nombre);

    if (itemExistente) {
      itemExistente.cantidad++;
    } else {
      this.items.push({
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        cantidad: 1
      });
    }
  }

  obtenerTotal(): number {
    return this.items.reduce((total, item) => total + item.precio * item.cantidad, 0);
  }

  vaciarCarrito() {
    this.items = [];
  }
}