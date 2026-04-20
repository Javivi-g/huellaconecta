import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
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
      descripcion: 'Tamaño mediano, cariñosa y juguetona.'
    },
    {
      id: 2,
      nombre: 'Max',
      especie: 'Gato',
      edad: 1,
      descripcion: 'Muy juguetón y sociable.'
    },
    {
      id: 3,
      nombre: 'Nina',
      especie: 'Perrita',
      edad: 3,
      descripcion: 'Tranquila, ideal para familia.'
    }
  ];
}