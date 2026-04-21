import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';

@Component({
  selector: 'app-admin-mascotas',
  templateUrl: './admin-mascotas.page.html',
  styleUrls: ['./admin-mascotas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminMascotasPage {
  
  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);

  // Objeto donde guardaremos los datos del formulario
  nuevaMascota = {
    nombre: '',
    especie: '',
    edad: 0,
    descripcion: '',
    imagen: 'assets/mascotas/nina.jpg' // Por ahora una fija mientras vemos Storage
  };

  async guardar() {
    if (this.nuevaMascota.nombre == '' || this.nuevaMascota.especie == '') {
      const toast = await this.toastCtrl.create({
        message: 'Por favor, completa los campos básicos',
        duration: 2000,
        color: 'warning'
      });
      toast.present();
      return;
    }

    try {
      await this.firebaseSvc.crearMascota(this.nuevaMascota);
      const toast = await this.toastCtrl.create({
        message: '¡Mascota agregada con éxito!',
        duration: 2000,
        color: 'success'
      });
      toast.present();
      this.navCtrl.back(); // Volver atrás al terminar
    } catch (error) {
      console.error(error);
    }
  }
}
