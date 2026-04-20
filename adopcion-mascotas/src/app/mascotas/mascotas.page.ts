import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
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
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  imports: [
    NgFor,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    RouterLink
  ],
})
export class MascotasPage {
  mascotas = [
    {
      id: 1,
      nombre: 'Luna',
      especie: 'Perrita',
      edad: 2,
      descripcion: 'Tamaño mediano, cariñosa y juguetona.',
      imagen: 'assets/mascotas/luna.jpg'
    },
    {
      id: 2,
      nombre: 'Max',
      especie: 'Gato',
      edad: 1,
      descripcion: 'Muy juguetón y sociable.',
      imagen: 'assets/mascotas/max.jpg'
    },
    {
      id: 3,
      nombre: 'Nina',
      especie: 'Perrita',
      edad: 3,
      descripcion: 'Tranquila, ideal para familia.',
      imagen: 'assets/mascotas/nina.jpg'
    }
  ];
}