import { Component, OnInit, inject } from '@angular/core';
import { NgIf, CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonImg,
  IonButtons, IonBackButton, IonSpinner, 
  IonBadge
} from '@ionic/angular/standalone';

// Importamos lo necesario de Firebase
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-detalle-mascota',
  templateUrl: './detalle-mascota.page.html',
  styleUrls: ['./detalle-mascota.page.scss'],
  standalone: true,
  imports: [
    NgIf, CommonModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonCard, IonImg,
    IonButtons, IonBackButton, IonSpinner, 
    IonBadge
  ],
})
export class DetalleMascotaPage implements OnInit {
  
  private route = inject(ActivatedRoute);
  private firestore = inject(Firestore);

  mascota: any = null;

  constructor() {}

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
