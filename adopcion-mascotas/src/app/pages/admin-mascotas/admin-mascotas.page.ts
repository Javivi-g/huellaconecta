import { Component, OnInit, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton, 
  IonItem, IonLabel, IonInput, IonTextarea, IonButtons, IonBackButton,
  IonSelect, IonSelectOption, IonIcon 
} from '@ionic/angular/standalone';
import { ToastController, NavController } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';
import { ActivatedRoute } from '@angular/router';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { cameraOutline, imageOutline } from 'ionicons/icons';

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
    IonSelect, IonSelectOption, IonIcon 
  ]
})
export class AdminMascotasPage implements OnInit {
  
  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private navCtrl = inject(NavController);
  private route = inject(ActivatedRoute);
  private zone = inject(NgZone);

  idMascota: string | null = null;

  nuevaMascota = {
    nombre: '',
    especie: '',
    edad: 0,
    descripcion: '',
    imagen: ''
  };

  constructor() {
    addIcons({ cameraOutline, imageOutline });
  }

  ngOnInit() {
    const data = this.route.snapshot.queryParamMap.get('datos');
    if (data) {
      const mascotaParaEditar = JSON.parse(data);
      this.idMascota = mascotaParaEditar.id;
      this.nuevaMascota = mascotaParaEditar;
    }
  }

  async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt
      });
      if (image.dataUrl) {
        this.nuevaMascota.imagen = image.dataUrl;
      }
    } catch (error) {
      console.log('Cámara cancelada');
    }
  }

  async guardar() {
    if (!this.nuevaMascota.nombre || !this.nuevaMascota.especie) {
      this.mostrarToast('Nombre y especie obligatorios', 'warning');
      return;
    }

    try {
      // 1. Intentamos la subida
      if (this.idMascota) {
        await this.firebaseSvc.actualizarMascota(this.idMascota, this.nuevaMascota);
      } else {
        await this.firebaseSvc.crearMascota(this.nuevaMascota);
      }

      // 2. Si la subida fue exitosa, ejecutamos el aviso y la salida
      // Usamos zone.run para "despertar" a la aplicación
      this.zone.run(async () => {
        await this.mostrarToast('¡Guardado con éxito!', 'success');
        this.navCtrl.back(); 
      });

    } catch (error) {
      console.error(error);
      this.zone.run(() => {
        this.mostrarToast('Error al guardar en la nube', 'danger');
      });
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
