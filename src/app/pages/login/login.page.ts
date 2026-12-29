import { Component, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonBackButton, IonItem, IonLabel, IonInput, ToastController, NavController
} from '@ionic/angular/standalone';
import { FirebaseService } from '../../services/firebase';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonButtons, IonBackButton, IonItem, IonLabel, IonInput
  ]
})
export class LoginPage {
  email = '';
  password = '';

  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);
  private zone = inject(NgZone);

  async entrar() {
    // 1. Validación rápida
    if (!this.email || !this.password) {
      this.mostrarMensaje('Completa los campos', 'warning');
      return;
    }

    // 2. Login sin bloqueos
    this.firebaseSvc.login(this.email, this.password)
      .then(() => {
        // SI EL LOGIN ES EXITOSO:
        this.zone.run(() => {
          this.mostrarMensaje('¡Bienvenido!', 'success');
          // Navegación inmediata
          this.navCtrl.navigateRoot('/home');
        });
      })
      .catch(() => {
        // SI HAY ERROR:
        this.zone.run(() => {
          this.mostrarMensaje('Datos incorrectos', 'danger');
        });
      });
  }

  async mostrarMensaje(texto: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: texto,
      duration: 2000,
      color: color,
      position: 'bottom'
    });
    toast.present();
  }
}
