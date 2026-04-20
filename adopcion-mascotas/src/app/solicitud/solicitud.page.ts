import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Toast } from '@capacitor/toast';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonItem,
  IonInput,
  IonTextarea,
  IonLabel
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-solicitud',
  templateUrl: './solicitud.page.html',
  styleUrls: ['./solicitud.page.scss'],
  imports: [
    NgIf,
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonItem,
    IonInput,
    IonTextarea,
    IonLabel
  ],
})
export class SolicitudPage {
  nombre = '';
  correo = '';
  telefono = '';
  motivo = '';

  async enviarSolicitud(form: NgForm) {
    if (form.invalid) {
      return;
    }

    await Toast.show({
      text: 'Solicitud enviada correctamente'
    });

    form.resetForm();
  }
}