import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, 
  IonItem, IonLabel, IonInput, IonTextarea, IonButtons, IonBackButton,
  IonSelect, IonSelectOption // <--- VITAL: Importar estos para Android
} from '@ionic/angular/standalone';
import { ToastController, NavController } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-mascotas',
  templateUrl: './admin-mascotas.page.html',
  styleUrls: ['./admin-mascotas.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, 
    IonItem, IonLabel, IonInput, IonTextarea, IonButtons, IonBackButton,
    IonSelect, IonSelectOption // <--- VITAL: Registrar estos aquí
  ]
})
export class AdminMascotasPage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);
  private route = inject(ActivatedRoute);

  idMascota: string | null = null;

  nuevaMascota = {
    nombre: '',
    especie: '',
    edad: 0,
    descripcion: '',
    imagen: 'assets/mascotas/nina.jpg'
  };

  ngOnInit() {
    const data = this.route.snapshot.queryParamMap.get('datos');
    if (data) {
      const mascotaParaEditar = JSON.parse(data);
      this.idMascota = mascotaParaEditar.id;
      this.nuevaMascota = mascotaParaEditar;
    }
  }

  async guardar() {
    // 1. VALIDACIÓN DE SEGURIDAD: Evita que se guarden datos vacíos
    if (!this.nuevaMascota.nombre || !this.nuevaMascota.especie) {
      this.mostrarToast('El nombre y la especie son obligatorios', 'warning');
      return;
    }

    try {
      if (this.idMascota) {
        // MODO EDITAR
        await this.firebaseSvc.actualizarMascota(this.idMascota, this.nuevaMascota);
        await this.mostrarToast('Mascota actualizada con éxito', 'success');
      } else {
        // MODO CREAR
        await this.firebaseSvc.crearMascota(this.nuevaMascota);
        await this.mostrarToast('Mascota creada con éxito', 'success');
      }
      this.navCtrl.back();
    } catch (error) {
      this.mostrarToast('Error al guardar datos', 'danger');
    }
  }

  async mostrarToast(msg: string, color: string = 'primary') {
    const toast = await this.toastCtrl.create({ 
      message: msg, 
      duration: 2000,
      color: color,
      position: 'top'
    });
    return toast.present();
  }
}
