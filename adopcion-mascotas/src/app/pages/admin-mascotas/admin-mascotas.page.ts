import { Component, OnInit, inject, NgZone } from '@angular/core'; // 1. Agregamos NgZone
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

// --- IMPORTS PARA LA CÁMARA ---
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
  private zone = inject(NgZone); // 2. Inyectamos la zona para la navegación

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
      // Clonamos el objeto para no tener problemas de referencia
      this.nuevaMascota = { ...mascotaParaEditar };
    }
  }

  async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Imagen de la Mascota',
        promptLabelPhoto: 'Elegir de la galería',
        promptLabelPicture: 'Tomar foto'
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
      this.mostrarToast('El nombre y la especie son obligatorios', 'warning');
      return;
    }

    // --- PUNTO CLAVE ---
    // Creamos una copia de los datos y eliminamos el ID si existe, 
    // porque Firebase no permite guardar el ID dentro del documento.
    const datosASubir = { ...this.nuevaMascota };
    delete (datosASubir as any).id; 

    try {
      if (this.idMascota) {
        // MODO EDITAR
        await this.firebaseSvc.actualizarMascota(this.idMascota, datosASubir);
        await this.mostrarToast('Mascota actualizada con éxito', 'success');
      } else {
        // MODO CREAR
        await this.firebaseSvc.crearMascota(datosASubir);
        await this.mostrarToast('Mascota creada con éxito', 'success');
      }

      // Navegamos hacia atrás dentro de la zona de Angular para que sea instantáneo
      this.zone.run(() => {
        this.navCtrl.back();
      });

    } catch (error) {
      console.error(error);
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
