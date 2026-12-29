import { Component, OnInit, inject } from '@angular/core';
import { NgIf, CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonImg,
  IonButtons, IonBackButton, IonSpinner
} from '@ionic/angular/standalone';

import { FirebaseService } from '../services/firebase';
import { Mascota } from '../models/mascota';

@Component({
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.page.html',
  styleUrls: ['./detalle-mascota.page.scss'],
  standalone: true,
  imports: [
    NgIf, CommonModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonCard, IonImg,
    IonButtons, IonBackButton, IonSpinner
  ],
})
export class DetalleMascotaPage implements OnInit {
  
  private route = inject(ActivatedRoute);
  private firebaseSvc = inject(FirebaseService);

  mascota: Mascota | null = null;
  cargando = true;

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      try {
        this.mascota = await this.firebaseSvc.obtenerMascota(id);
      } catch (error) {
        console.error("Error al obtener detalle:", error);
      }
    }
    this.cargando = false;
  }
}
