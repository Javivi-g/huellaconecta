import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';
import { ActivatedRoute } from '@angular/router'; // Para capturar datos si editamos

@Component({
  selector: 'app-admin-mascotas',
  templateUrl: './admin-mascotas.page.html',
  styleUrls: ['./admin-mascotas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminMascotasPage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);
  private route = inject(ActivatedRoute);

  // Variable para saber si estamos editando o creando
  idMascota: string | null = null;

  nuevaMascota = {
    nombre: '',
    especie: '',
    edad: 0,
    descripcion: '',
    imagen: 'assets/mascotas/nina.jpg'
  };

  ngOnInit() {
    // Intentamos recibir datos por si venimos del botón "Editar"
    const data = this.route.snapshot.queryParamMap.get('datos');
    if (data) {
      const mascotaParaEditar = JSON.parse(data);
      this.idMascota = mascotaParaEditar.id;
      this.nuevaMascota = mascotaParaEditar;
    }
  }

  async guardar() {
    try {
      if (this.idMascota) {
        // MODO EDITAR
        await this.firebaseSvc.actualizarMascota(this.idMascota, this.nuevaMascota);
        this.mostrarToast('Mascota actualizada con éxito');
      } else {
        // MODO CREAR
        await this.firebaseSvc.crearMascota(this.nuevaMascota);
        this.mostrarToast('Mascota creada con éxito');
      }
      this.navCtrl.back();
    } catch (error) {
      this.mostrarToast('Error al guardar datos');
    }
  }

  async mostrarToast(msg: string) {
    const toast = await this.toastCtrl.create({ message: msg, duration: 2000 });
    toast.present();
  }
}
