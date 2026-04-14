import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EspeciesService } from '../../services/especies.service';
import { Especie } from '../../models/especie';

@Component({
  selector: 'app-especies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './especies.component.html',
  styleUrls: ['./especies.component.css']
})
export class EspeciesComponent implements OnInit {

  especies: Especie[] = [];
  especiesOriginal: Especie[] = []; // 👈 copia original
  especieActual!: Especie;
  index = 0;

  constructor(private especiesService: EspeciesService){}

  ngOnInit(){
    this.especies = this.especiesService.getEspecies();
    this.especiesOriginal = [...this.especies]; // 👈 guardamos copia

    this.especieActual = this.especies[0];

    setInterval(() => {
      this.index = (this.index + 1) % this.especies.length;
      this.especieActual = this.especies[this.index];
    }, 3000);
  }

  // 🔤 Orden alfabético
  ordenarPorNombre() {
    this.especies = [...this.especies].sort((a, b) =>
      a.nombre.localeCompare(b.nombre)
    );
  }

  // 🧩 Orden por categoría (Flora primero, luego Fauna)
  ordenarPorCategoria() {
    this.especies = [...this.especies].sort((a, b) =>
      a.categoria.localeCompare(b.categoria)
    );
  }

  // 🔄 Resetear al orden original (opcional pero útil)
  resetOrden() {
    this.especies = [...this.especiesOriginal];
  }
}