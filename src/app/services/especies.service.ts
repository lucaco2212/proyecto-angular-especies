import { Injectable } from '@angular/core';
import { Especie } from '../models/especie';

@Injectable({
  providedIn: 'root'
})
export class EspeciesService {

  private especies: Especie[] = [
    {
      id: 1,
      nombre: 'Huemul',
      categoria: 'Fauna',
      descripcion: 'Ciervo nativo de Chile en peligro de extinción que habita en la cordillera.',
      imagen: 'assets/img/huemul.jpg'
    },
    {
      id: 2,
      nombre: 'Copihue',
      categoria: 'Flora',
      descripcion: 'Flor nacional de Chile, símbolo del bosque templado del sur.',
      imagen: 'assets/img/copihue.jpg'
    },
    {
      id: 3,
      nombre: 'Cóndor Andino',
      categoria: 'Fauna',
      descripcion: 'Ave voladora más grande del mundo y símbolo de la cordillera de los Andes.',
      imagen: 'assets/img/condor.jpg'
    },

    // NUEVAS ESPECIES 🌱
    {
      id: 4,
      nombre: 'Araucaria',
      categoria: 'Flora',
      descripcion: 'Árbol milenario típico del sur de Chile y sagrado para el pueblo mapuche.',
      imagen: 'assets/img/araucaria.jpg'
    },
    {
      id: 5,
      nombre: 'Puma',
      categoria: 'Fauna',
      descripcion: 'Gran felino sudamericano que habita en montañas y bosques chilenos.',
      imagen: 'assets/img/puma.jpg'
    },
    {
      id: 6,
      nombre: 'Pingüino de Humboldt',
      categoria: 'Fauna',
      descripcion: 'Pingüino que habita en la costa norte y centro de Chile.',
      imagen: 'assets/img/pinguino.jpg'
    }
  ];

  // 🔹 Obtener todas
  getEspecies(): Especie[] {
    return this.especies;
  }

  // ⭐ NUEVO MÉTODO QUE FALTABA
  getEspeciePorNombre(nombre: string): Especie | undefined {
    return this.especies.find(e => e.nombre === nombre);
  }

}