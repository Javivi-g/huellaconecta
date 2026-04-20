import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.page.html',
  styleUrls: ['./detalle-mascota.page.scss'],
  imports: [
    NgIf,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    RouterLink
  ],
})
export class DetalleMascotaPage {
  mascota: any;

  mascotas = [
    {
      id: 1,
      nombre: 'Luna',
      especie: 'Perrita',
      edad: 2,
      descripcion: 'Tamaño mediano, carinosa y juguetona.',
      tamano: 'Mediano',
      estado: 'Disponible'
    },
    {
      id: 2,
      nombre: 'Max',
      especie: 'Gato',
      edad: 1,
      descripcion: 'Muy juguetón y sociable.',
      tamano: 'Pequeño',
      estado: 'Disponible'
    },
    {
      id: 3,
      nombre: 'Nina',
      especie: 'Perrita',
      edad: 3,
      descripcion: 'Tranquila, ideal para familia.',
      tamano: 'Mediano',
      estado: 'Disponible'
    }
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.mascota = this.mascotas.find(m => m.id === id);
  }
}