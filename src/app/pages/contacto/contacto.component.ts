import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MensajesService } from '../../services/mensajes.service';
import { Mensaje } from '../../models/mensaje';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {

  formulario: FormGroup;
  enviado = false;

  constructor(
    private fb: FormBuilder,
    private mensajesService: MensajesService
  ) {
    this.formulario = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      rut: ['', Validators.required], // ✅ nuevo campo
      edad: ['', [Validators.required, Validators.min(1)]], // ✅ nuevo campo
      mensaje: ['', Validators.required]
    });
  }

  enviar() {
    if (this.formulario.valid) {

      const nuevoMensaje: Mensaje = {
        nombre: this.formulario.value.nombre,
        email: this.formulario.value.email,
        mensaje: this.formulario.value.mensaje,
        fecha: new Date()
      };

      this.mensajesService.guardarMensaje(nuevoMensaje);

      this.enviado = true;
      this.formulario.reset();

    } else {
      this.enviado = false;
      this.formulario.markAllAsTouched();
    }
  }
}