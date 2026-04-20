import { Component, OnInit, inject } from '@angular/core'; // Añadimos OnInit e inject
import { NgFor, NgIf, AsyncPipe } from '@angular/common'; // Añadimos AsyncPipe
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonCardContent, IonCardHeader, IonCardTitle,
  IonSearchbar, IonSegment, IonSegmentButton, IonLabel
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

// 1. Importamos el servicio y herramientas de RxJS
import { FirebaseService } from '../services/firebase'; 
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';

@Component({
  selector: 'app-mascotas',
  templateUrl: './mascotas.page.html',
  styleUrls: ['./mascotas.page.scss'],
  standalone: true,
  imports: [
    NgFor, NgIf, AsyncPipe, // El AsyncPipe es clave para Firebase
    FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle,
    IonSearchbar, IonSegment, IonSegmentButton, IonLabel, RouterLink
  ],
})
export class MascotasPage implements OnInit {
  
  // 2. Inyectamos el servicio
  private firebaseSvc = inject(FirebaseService);

  // Variables para filtros (usamos "Subjects" para que reaccionen al cambio)
  busqueda$ = new BehaviorSubject<string>('');
  filtroEspecie$ = new BehaviorSubject<string>('todas');
  
  // Esta será la lista final que verás en el HTML
  mascotasFiltradas$!: Observable<any[]>;

  ngOnInit() {
    // 3. Obtenemos las mascotas de Firebase
    const mascotasFirebase$ = this.firebaseSvc.obtenerMascotas();

    // 4. Combinamos los datos de la nube con tus filtros de búsqueda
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

  // Funciones para actualizar los filtros cuando escribes o tocas un segmento
  onSearchChange(event: any) {
    this.busqueda$.next(event.detail.value || '');
  }

  onFilterChange(event: any) {
    this.filtroEspecie$.next(event.detail.value || 'todas');
  }
}
