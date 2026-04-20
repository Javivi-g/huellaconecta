import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonItem,
  IonInput,
  IonTextarea,
  IonLabel,
  IonToast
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
    IonLabel,
    IonToast
  ],
})
export class SolicitudPage {
  nombre = '';
  correo = '';
  telefono = '';
  motivo = '';
  mostrarToast = false;

  enviarSolicitud(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.mostrarToast = true;
    form.resetForm();
  }

  cerrarToast() {
    this.mostrarToast = false;
  }
}