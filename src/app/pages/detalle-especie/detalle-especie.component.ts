import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EspeciesService } from '../../services/especies.service';

@Component({
  selector: 'app-detalle-especie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-especie.component.html',
  styleUrls: ['./detalle-especie.component.css']
})
export class DetalleEspecieComponent {

  especie: any;

  constructor(
    private route: ActivatedRoute,
    private especiesService: EspeciesService
  ) {
    this.route.params.subscribe(params => {
      const nombre = params['nombre'];
      this.especie = this.especiesService.getEspeciePorNombre(nombre);
    });
  }

}