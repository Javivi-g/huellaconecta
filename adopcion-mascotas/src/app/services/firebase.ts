import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  // Inyectamos la base de datos Firestore
  private firestore = inject(Firestore);

  constructor() { }

  // Función para guardar una mascota nueva
  crearMascota(mascota: any) {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return addDoc(mascotaRef, mascota);
  }

  // Función para traer la lista de todas las mascotas
  obtenerMascotas(): Observable<any[]> {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return collectionData(mascotaRef, { idField: 'id' }) as Observable<any[]>;
  }
}
