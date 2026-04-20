import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  imports: [
    NgFor,
    NgIf,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    RouterLink
  ],
})
export class MascotasPage {
  busqueda = '';
  filtroEspecie = 'todas';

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

  get mascotasFiltradas() {
    return this.mascotas.filter(mascota => {
      const coincideNombre = mascota.nombre
        .toLowerCase()
        .includes(this.busqueda.toLowerCase());

      const coincideEspecie =
        this.filtroEspecie === 'todas' ||
        mascota.especie.toLowerCase() === this.filtroEspecie.toLowerCase();

      return coincideNombre && coincideEspecie;
    });
  }
}