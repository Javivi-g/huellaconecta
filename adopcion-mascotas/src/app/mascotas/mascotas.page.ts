import { Component, OnInit, inject, NgZone } from '@angular/core'; // Añadimos NgZone
import { NgFor, NgIf, AsyncPipe, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonCardContent,
  IonSearchbar, IonSegment, IonSegmentButton, IonLabel,
  IonIcon, AlertController 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

import { FirebaseService } from '../services/firebase'; 
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { addIcons } from 'ionicons'; 
import { trashOutline, createOutline, pawOutline, locationOutline } from 'ionicons/icons'; // Añadimos iconos del nuevo diseño

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  standalone: true,
  imports: [
    NgFor, NgIf, AsyncPipe, JsonPipe,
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
  
  mascotasFiltradas$!: Observable<any[]>;
  
  estaLogueado = false;
  esAdmin = false;

  constructor() {
    addIcons({ trashOutline, createOutline, pawOutline, locationOutline });
  }

  ngOnInit() {
    // 🛡️ LÓGICA DE PERMISOS
    this.firebaseSvc.getUserState().subscribe(user => {
      this.zone.run(async () => {
        this.estaLogueado = !!user;

        if (user) {
          // Buscamos el rol en la colección 'usuarios' que creamos en Firestore
          const userData: any = await this.firebaseSvc.getDocument(`usuarios/${user.uid}`);
          this.esAdmin = userData?.role === 'admin';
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
          const coincideNombre = mascota.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

          const coincideEspecie =
            filtro === 'todas' ||
            mascota.especie.toLowerCase() === filtro.toLowerCase();

          return coincideNombre && coincideEspecie;
        });
      })
    );
  }

  async confirmarEliminacion(id: string, nombre: string) {
    const alert = await this.alertCtrl.create({
      header: '¿Eliminar Mascota?',
      message: `¿Estás seguro de que quieres eliminar a **${nombre}**? Esta acción no se puede deshacer.`,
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
