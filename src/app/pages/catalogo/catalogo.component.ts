import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

interface Producto{
  nombre:string;
  categoria:string;
  precio:number;
  imagen:string;
}

@Component({
  selector:'app-catalogo',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./catalogo.component.html',
  styleUrls:['./catalogo.component.css']
})
export class CatalogoComponent{

  constructor(private carritoService: CarritoService){}

  productos:Producto[]=[
    {
      nombre:'Miel Orgánica',
      categoria:'Alimentos',
      precio:6500,
      imagen:'assets/img/miel.jpg'
    },
    {
      nombre:'Té de Hierbas',
      categoria:'Infusiones',
      precio:4200,
      imagen:'assets/img/te.jpg'
    },
    {
      nombre:'Aceite Esencial',
      categoria:'Bienestar',
      precio:8900,
      imagen:'assets/img/aceite.jpg'
    },
    {
      nombre:'Bolsa Ecológica',
      categoria:'Accesorios',
      precio:3500,
      imagen:'assets/img/bolsa.jpg'
    },
    {
      nombre:'Jabón Natural',
      categoria:'Bienestar',
      precio:3900,
      imagen:'assets/img/jabon.jpg'
    },
    {
      nombre:'Mate de Madera',
      categoria:'Accesorios',
      precio:9900,
      imagen:'assets/img/mate.jpg'
    },
    {
      nombre:'Cuaderno Reciclado',
      categoria:'Papelería',
      precio:4500,
      imagen:'assets/img/cuaderno.jpg'
    },
    {
      nombre:'Termo de Acero',
      categoria:'Accesorios',
      precio:12900,
      imagen:'assets/img/termo.jpg'
    }
  ];

  agregar(producto:Producto){
    this.carritoService.agregarProducto(producto);
    alert(producto.nombre + " agregado al carrito 🛒");
  }
}