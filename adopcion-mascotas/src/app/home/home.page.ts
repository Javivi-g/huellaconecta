import { Component, OnInit, inject, NgZone, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon // Añadido para evitar errores en el header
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
    IonIcon, // Registramos IonButtons para el Toolbar
    RouterLink,
    CommonModule
  ],
})
export class HomePage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);
  
  estaLogueado = false;

  constructor() {
    // Registramos los iconos que usas en los botones de Admin
    addIcons({ addCircleOutline, mailOutline });
  }

  ngOnInit() {
    this.firebaseSvc.getUserState().subscribe(user => {
      // Sincronizamos con la zona de Angular para actualizar la interfaz en Android
      this.zone.run(() => {
        this.estaLogueado = !!user;
        this.cdr.detectChanges(); // Forzamos el refresco para mostrar la zona Admin
      });
    });
  }

  async salir() {
    try {
      await this.firebaseSvc.logout();
      // Refrescamos la vista inmediatamente tras el logout
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
