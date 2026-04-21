import { Component, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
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
      .then((res) => {
        // SI EL LOGIN ES EXITOSO:
        this.zone.run(() => {
          this.mostrarMensaje('¡Bienvenido!', 'success');
          // Navegación inmediata
          this.navCtrl.navigateRoot('/home');
        });
      })
      .catch((err) => {
        // SI HAY ERROR:
        this.zone.run(() => {
          this.mostrarMensaje('Datos incorrectos', 'danger');
        });
      });
  }

  // Función de mensaje simplificada (sin promesas, solo fuego y olvido)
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
