import { Component, inject, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonItem, IonInput, IonTextarea, IonLabel, IonButtons, IonBackButton, ToastController
} from '@ionic/angular/standalone';

import { FirebaseService } from '../services/firebase';

@Component({
  selector: 'app-solicitud',
  templateUrl: './solicitud.page.html',
  styleUrls: ['./solicitud.page.scss'],
  standalone: true,
  imports: [
    NgIf, FormsModule, RouterLink, IonHeader, IonToolbar, IonTitle, 
    IonContent, IonButton, IonItem, IonInput, IonTextarea, IonLabel,
    IonButtons, IonBackButton
  ],
})
export class SolicitudPage implements OnInit {
  nombre = '';
  correo = '';
  telefono = '';
  motivo = '';
  
  nombreMascota: string | null = '';

  private firebaseSvc = inject(FirebaseService);
  private toastCtrl = inject(ToastController);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    // Capturamos el nombre de la mascota que viene en la URL
    this.nombreMascota = this.route.snapshot.queryParamMap.get('mascota');
  }

  async enviarSolicitud(form: NgForm) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(this.correo)) {
      this.mostrarMensaje('Por favor, ingresa un correo válido', 'warning');
      return;
    }

    if (this.telefono.toString().length < 9) {
      this.mostrarMensaje('El teléfono debe tener al menos 9 dígitos', 'warning');
      return;
    }

    const nuevaSolicitud = {
      mascotaInteresada: this.nombreMascota,
      nombreSolicitante: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      motivo: this.motivo,
      fecha: new Date().toISOString(),
      estado: 'Pendiente'
    };

    try {
      await this.firebaseSvc.crearSolicitud(nuevaSolicitud);
      this.mostrarMensaje(`Solicitud por ${this.nombreMascota} enviada con éxito`, 'success');
      form.resetForm();
      this.router.navigate(['/mascotas']);
    } catch (error) {
      console.error(error);
      this.mostrarMensaje('Error al enviar la solicitud', 'danger');
    }
  }

  async mostrarMensaje(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }
}
