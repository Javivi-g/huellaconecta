import { Component, OnInit, inject } from '@angular/core';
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

// 1. Importamos las herramientas de iconos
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
  estaLogueado = false;

  constructor() {
    // 2. Registramos los iconos que usamos en el HTML
    addIcons({ addCircleOutline, mailOutline });
  }

  ngOnInit() {
    this.firebaseSvc.getUserState().subscribe(user => {
      this.estaLogueado = !!user;
    });
  }

  async salir() {
    try {
      await this.firebaseSvc.logout();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
