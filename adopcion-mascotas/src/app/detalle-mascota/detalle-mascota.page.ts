import { Component, OnInit, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg,
  IonButtons, IonBackButton, IonSpinner // <--- Agregamos IonSpinner aquí
} from '@ionic/angular/standalone';

// Importamos lo necesario de Firebase
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.page.html',
  styleUrls: ['./detalle-mascota.page.scss'],
  standalone: true,
  imports: [
    NgIf, IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonImg,
    IonButtons, IonBackButton, IonSpinner, // <--- Y aquí también
    RouterLink
  ],
})
export class DetalleMascotaPage implements OnInit {
  
  private route = inject(ActivatedRoute);
  private firestore = inject(Firestore);

  mascota: any = null;

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      try {
        const petRef = doc(this.firestore, `mascotas/${id}`);
        const petSnap = await getDoc(petRef);
        
        if (petSnap.exists()) {
          this.mascota = petSnap.data();
        } else {
          console.log("No existe la mascota con ese ID");
        }
      } catch (error) {
        console.error("Error al obtener detalle:", error);
      }
    }
  }
}
