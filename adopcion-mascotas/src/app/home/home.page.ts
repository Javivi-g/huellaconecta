import { Component, OnInit, inject, NgZone, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
// 1. Agregamos 'pawOutline' a los iconos importados
import { addCircleOutline, mailOutline, pawOutline } from 'ionicons/icons'; 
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
  private cdr = inject(ChangeDetectorRef);
  
  estaLogueado = false;

  constructor() {
    // 2. Registramos 'pawOutline' para que el icono de la huella funcione
    addIcons({ addCircleOutline, mailOutline, pawOutline });
  }

  ngOnInit() {
    this.firebaseSvc.getUserState().subscribe(user => {
      this.zone.run(() => {
        this.estaLogueado = !!user;
        this.cdr.detectChanges();
      });
    });
  }

  async salir() {
    try {
      await this.firebaseSvc.logout();
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
