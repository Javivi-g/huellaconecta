import { Component, OnInit, inject, NgZone, ChangeDetectorRef } from '@angular/core'; // 1. Añadimos ChangeDetectorRef
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonButtons
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { addCircleOutline, mailOutline } from 'ionicons/icons';
import { FirebaseService } from '../services/firebase';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton, 
    IonIcon,
    RouterLink,
    CommonModule
  ],
})
export class HomePage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef); // 2. Inyectamos el detector de cambios
  
  estaLogueado = false;

  constructor() {
    addIcons({ addCircleOutline, mailOutline });
  }

  ngOnInit() {
    this.firebaseSvc.getUserState().subscribe(user => {
      // Usamos la zona y el detector de cambios para que Android
      // muestre el botón de Admin inmediatamente al cargar
      this.zone.run(() => {
        this.estaLogueado = !!user;
        this.cdr.detectChanges(); // 3. Forzamos el refresco visual
      });
    });
  }

  async salir() {
    try {
      await this.firebaseSvc.logout();
      // Al usar detectChanges, los botones desaparecerán al instante al cerrar sesión
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
