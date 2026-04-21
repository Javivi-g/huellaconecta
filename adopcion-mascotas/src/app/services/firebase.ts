import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

// --- NUEVOS IMPORTS PARA LOGIN ---
import { Auth, signInWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);
  
  // Inyectamos el módulo de Autenticación
  private auth = inject(Auth); 

  constructor() { }

  // ==========================================
  // FUNCIONES DE AUTENTICACIÓN
  // ==========================================

  // Iniciar sesión con correo y clave
  login(email: string, pass: string) {
    return signInWithEmailAndPassword(this.auth, email, pass);
  }

  // Cerrar sesión
  logout() {
    return signOut(this.auth);
  }

  // Observa si el usuario está conectado o no
  getUserState() {
    return authState(this.auth);
  }

  // ==========================================
  // FUNCIONES DE MASCOTAS (Tus funciones actuales)
  // ==========================================

  crearMascota(mascota: any) {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return addDoc(mascotaRef, mascota);
  }

  obtenerMascotas(): Observable<any[]> {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return collectionData(mascotaRef, { idField: 'id' }) as Observable<any[]>;
  }

  crearSolicitud(solicitud: any) {
  const solicitudRef = collection(this.firestore, 'solicitudes');
  return addDoc(solicitudRef, solicitud);
}
}
