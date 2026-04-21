import { Component, OnInit, inject } from '@angular/core'; // Añadimos OnInit e inject
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // ¡VITAL para usar *ngIf!
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon, // Opcional si quieres iconos
  IonButtons
} from '@ionic/angular/standalone';

// Importamos tu servicio de Firebase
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
    RouterLink,
    CommonModule // <--- No olvides este para el *ngIf
  ],
})
export class HomePage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  
  // Esta variable controlará qué botones se ven
  estaLogueado = false;

  ngOnInit() {
    // 1. Escuchamos el estado del usuario en tiempo real
    this.firebaseSvc.getUserState().subscribe(user => {
      if (user) {
        this.estaLogueado = true;
      } else {
        this.estaLogueado = false;
      }
    });
  }

  // 2. Función para salir
  async salir() {
    try {
      await this.firebaseSvc.logout();
      // Al salir, Firebase avisará al subscribe de arriba y estaLogueado será false
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  }
}
