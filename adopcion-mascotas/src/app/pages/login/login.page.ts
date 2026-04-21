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
        await this.firebaseSvc.login(this.email, this.password);
        
        const toast = await this.toastCtrl.create({
          message: '¡Bienvenido!',
          duration: 2000,
          color: 'success'
        });
        toast.present();

        this.navCtrl.navigateRoot('/home'); // Al entrar, vamos al Home

      } catch (error: any) {
        const toast = await this.toastCtrl.create({
          message: 'Usuario o contraseña incorrectos',
          duration: 2000,
          color: 'danger'
        });
        toast.present();
      }
    }
  }
}
