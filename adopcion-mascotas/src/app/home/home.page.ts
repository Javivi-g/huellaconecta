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
  esAdmin = false;

  constructor() {
    addIcons({ addCircleOutline, mailOutline, pawOutline });
  }

  ngOnInit() {
    this.firebaseSvc.getUserState().subscribe(user => {
      this.zone.run(async () => {
        this.estaLogueado = !!user;

        if (user) {
          try {
            const userData: any = await this.firebaseSvc.getDocument(`usuarios/${user.uid}`);
            
            // 🛡️ Si el campo 'role' es exactamente 'admin', habilitamos la zona
            this.esAdmin = userData?.role === 'admin';
          } catch (error) {
            console.error("Error obteniendo rol:", error);
            this.esAdmin = false;
          }
        } else {
          // Si no hay usuario, nadie es admin
          this.esAdmin = false;
        }

        this.cdr.detectChanges();
      });
    });
  }

  async salir() {
    try {
      await this.firebaseSvc.logout();
      this.esAdmin = false;
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
