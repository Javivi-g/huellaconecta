import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FirebaseService } from '../../services/firebase';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-admin-solicitudes',
  templateUrl: './admin-solicitudes.page.html',
  styleUrls: ['./admin-solicitudes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class AdminSolicitudesPage implements OnInit {
  private firebaseSvc = inject(FirebaseService);
  solicitudes$!: Observable<any[]>;

  ngOnInit() {
    this.solicitudes$ = this.firebaseSvc.obtenerSolicitudes();
  }
}
