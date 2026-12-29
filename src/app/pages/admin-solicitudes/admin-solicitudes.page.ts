import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailUnreadOutline } from 'ionicons/icons';
import { FirebaseService } from '../../services/firebase';
import { Observable } from 'rxjs';
import { Solicitud } from '../../models/solicitud';

@Component({
  selector: 'app-admin-solicitudes',
  templateUrl: './admin-solicitudes.page.html',
  styleUrls: ['./admin-solicitudes.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonIcon
  ]
})
export class AdminSolicitudesPage implements OnInit {
  private firebaseSvc = inject(FirebaseService);
  solicitudes$!: Observable<Solicitud[]>;

  constructor() {
    addIcons({ mailUnreadOutline });
  }

  ngOnInit() {
    this.solicitudes$ = this.firebaseSvc.obtenerSolicitudes();
  }
}
