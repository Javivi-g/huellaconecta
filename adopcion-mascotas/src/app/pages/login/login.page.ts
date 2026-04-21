import { Component, inject } from '@angular/core';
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

  async entrar() {
    if (this.email && this.password) {
      try {
        // 1. Intentamos el inicio de sesión
        await this.firebaseSvc.login(this.email, this.password);
        
        // 2. Mostramos mensaje de éxito
        const toast = await this.toastCtrl.create({
          message: '¡Bienvenido Administrador!',
          duration: 1500,
          color: 'success',
          position: 'top'
        });
        await toast.present();

        // 3. NAVEGACIÓN CRÍTICA PARA ANDROID:
        // Usamos navigateRoot para limpiar el historial y forzar la carga del Home
        // Esto evita que te quedes "pegado" en la pantalla de login.
        await this.navCtrl.navigateRoot('/home', { animated: true, animationDirection: 'forward' });

      } catch (error: any) {
        console.error('Error de login:', error);
        const toast = await this.toastCtrl.create({
          message: 'Error: Credenciales no válidas',
          duration: 2000,
          color: 'danger',
          position: 'top'
        });
        await toast.present();
      }
    } else {
      // Si intenta entrar con campos vacíos
      const toast = await this.toastCtrl.create({
        message: 'Por favor, completa todos los campos',
        duration: 2000,
        color: 'warning',
        position: 'top'
      });
      await toast.present();
    }
  }
}
