import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonImg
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
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonImg,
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
      descripcion: 'Tamaño mediano, cariñosa y juguetona.',
      tamano: 'Mediano',
      estado: 'Disponible',
      imagen: 'assets/mascotas/luna.jpg'
    },
    {
      id: 2,
      nombre: 'Max',
      especie: 'Gato',
      edad: 1,
      descripcion: 'Muy juguetón y sociable.',
      tamano: 'Pequeño',
      estado: 'Disponible',
      imagen: 'assets/mascotas/max.jpg'
    },
    {
      id: 3,
      nombre: 'Nina',
      especie: 'Perrita',
      edad: 3,
      descripcion: 'Tranquila, ideal para familia.',
      tamano: 'Mediano',
      estado: 'Disponible',
      imagen: 'assets/mascotas/nina.jpg'
    }
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.mascota = this.mascotas.find(m => m.id === id);
  }
}