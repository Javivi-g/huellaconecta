import { Component, inject, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular'; // Usaremos NavController de vuelta pero con zona
import { FirebaseService } from '../../services/firebase';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  // Variables ligadas al [(ngModel)]
  email = '';
  password = '';

  // Inyecciones individuales
  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  constructor() {}

  async entrar() {
    // 1. Validación básica antes de llamar a Firebase
    if (!this.email || !this.password) {
      this.mostrarMensaje('Por favor, rellena todos los campos', 'warning');
      return;
    }

    try {
      // 2. Intento de Login
      console.log('Intentando login para:', this.email);
      const res = await this.firebaseSvc.login(this.email, this.password);

      if (res && res.user) {
        this.mostrarMensaje('¡Bienvenido Administrador!', 'success');
        
        // 3. NAVEGACIÓN FORZADA (Zona + NavController)
        this.zone.run(() => {
          this.navCtrl.navigateRoot('/home', { animated: true });
          this.cdr.detectChanges();
        });
      }

    } catch (error: any) {
      console.error('Error en el proceso de login:', error);
      
      // 4. MANEJO DE ERRORES VISIBLE
      let mensaje = 'Error al intentar conectar';
      if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        mensaje = 'Correo o contraseña incorrectos';
      }

      this.mostrarMensaje(mensaje, 'danger');
    }
  }

  // Función interna para asegurar que los mensajes SIEMPRE salgan
  async mostrarMensaje(texto: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: texto,
      duration: 2000,
      color: color,
      position: 'top'
    });
    await toast.present();
    this.cdr.detectChanges(); // Forzamos que el Toast se dibuje en el celular
  }
}
