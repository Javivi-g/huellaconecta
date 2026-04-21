import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  addDoc, 
  collectionData, 
  doc, 
  updateDoc, 
  deleteDoc 
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

// --- IMPORTS DE AUTENTICACIÓN ---
import { Auth, signInWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);
  private auth = inject(Auth); 

  constructor() { }

  // ==========================================
  // 1. FUNCIONES DE AUTENTICACIÓN
  // ==========================================

  login(email: string, pass: string) {
    return signInWithEmailAndPassword(this.auth, email, pass);
  }

  logout() {
    return signOut(this.auth);
  }

  getUserState() {
    return authState(this.auth);
  }

  // ==========================================
  // 2. FUNCIONES DE MASCOTAS (CRUD Completo)
  // ==========================================

  crearMascota(mascota: any) {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return addDoc(mascotaRef, mascota);
  }

  obtenerMascotas(): Observable<any[]> {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return collectionData(mascotaRef, { idField: 'id' }) as Observable<any[]>;
  }

  // Función para editar una mascota
  actualizarMascota(id: string, mascota: any) {
    const mascotaDocRef = doc(this.firestore, `mascotas/${id}`);
    return updateDoc(mascotaDocRef, mascota);
  }

  // Función para borrar una mascota
  eliminarMascota(id: string) {
    const mascotaDocRef = doc(this.firestore, `mascotas/${id}`);
    return deleteDoc(mascotaDocRef);
  }

  // ==========================================
  // 3. FUNCIONES DE SOLICITUDES
  // ==========================================

  crearSolicitud(solicitud: any) {
    const solicitudRef = collection(this.firestore, 'solicitudes');
    return addDoc(solicitudRef, solicitud);
  }

  obtenerSolicitudes(): Observable<any[]> {
    const solicitudesRef = collection(this.firestore, 'solicitudes');
    return collectionData(solicitudesRef, { idField: 'id' }) as Observable<any[]>;
  }

  // Opcional: Función para borrar una solicitud (cuando ya se procesó)
  eliminarSolicitud(id: string) {
    const solicitudDocRef = doc(this.firestore, `solicitudes/${id}`);
    return deleteDoc(solicitudDocRef);
  }
}
