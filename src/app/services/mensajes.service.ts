import { Injectable } from '@angular/core';
import { Mensaje } from '../models/mensaje';

@Injectable({
  providedIn: 'root'
})
export class MensajesService {

  private mensajes: Mensaje[] = [];

  constructor() {}

  guardarMensaje(mensaje: Mensaje) {
    this.mensajes.push(mensaje);
    console.log('Mensajes guardados:', this.mensajes);
  }

  obtenerMensajes(): Mensaje[] {
    return this.mensajes;
  }
}
