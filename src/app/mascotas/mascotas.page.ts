import { Component, OnInit, inject, NgZone } from '@angular/core';
import { NgFor, NgIf, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonCardContent,
  IonSearchbar, IonSegment, IonSegmentButton, IonLabel,
  IonIcon, AlertController 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

import { FirebaseService } from '../services/firebase';
import { Mascota } from '../models/mascota';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { addIcons } from 'ionicons'; 
import { trashOutline, createOutline, pawOutline, locationOutline } from 'ionicons/icons';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  standalone: true,
  imports: [
    NgFor, NgIf, AsyncPipe,
    FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButton, IonCard, IonCardContent,
    IonSearchbar, IonSegment, IonSegmentButton, IonLabel, IonIcon, RouterLink
  ],
})
export class MascotasPage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private alertCtrl = inject(AlertController); 
  private zone = inject(NgZone); // Inyectamos NgZone para refrescar la vista en Android

  busqueda$ = new BehaviorSubject<string>('');
  filtroEspecie$ = new BehaviorSubject<string>('todas');
  
  mascotasFiltradas$!: Observable<Mascota[]>;
  
  estaLogueado = false;
  esAdmin = false;

  constructor() {
    addIcons({ trashOutline, createOutline, pawOutline, locationOutline });
  }

  ngOnInit() {
    // Permisos del usuario
    this.firebaseSvc.getUserState().subscribe(user => {
      this.zone.run(async () => {
        this.estaLogueado = !!user;

        if (user) {
          this.esAdmin = await this.firebaseSvc.esAdmin(user.uid);
        } else {
          this.esAdmin = false;
        }
      });
    });

    const mascotasFirebase$ = this.firebaseSvc.obtenerMascotas();

    this.mascotasFiltradas$ = combineLatest([
      mascotasFirebase$,
      this.busqueda$,
      this.filtroEspecie$
    ]).pipe(
      map(([mascotas, busqueda, filtro]) => {
        return mascotas.filter(mascota => {
          const coincideNombre = (mascota.nombre ?? '')
            .toLowerCase()
            .includes(busqueda.toLowerCase());

          const coincideEspecie =
            filtro === 'todas' ||
            (mascota.especie ?? '').toLowerCase() === filtro.toLowerCase();

          return coincideNombre && coincideEspecie;
        });
      })
    );
  }

  async confirmarEliminacion(id: string, nombre: string) {
    const alert = await this.alertCtrl.create({
      header: '¿Eliminar Mascota?',
      message: `¿Estás seguro de que quieres eliminar a ${nombre}? Esta acción no se puede deshacer.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.firebaseSvc.eliminarMascota(id);
          }
        }
      ]
    });
    await alert.present();
  }

  onSearchChange(event: any) {
    this.busqueda$.next(event.detail.value || '');
  }

  onFilterChange(event: any) {
    this.filtroEspecie$.next(event.detail.value || 'todas');
  }
}
