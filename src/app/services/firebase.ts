import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  addDoc, 
  collectionData, 
  doc, 
  updateDoc, 
  deleteDoc,
  getDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { Solicitud } from '../models/solicitud';

// --- IMPORTS DE AUTENTICACIÓN ---
import { Auth, signInWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);
  private auth = inject(Auth); 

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

  /**
   * Obtiene un documento específico
   * @param path Ruta del documento, ej: 'usuarios/UID_DEL_USUARIO'
   */
  async getDocument(path: string) {
    const snap = await getDoc(doc(this.firestore, path));
    return snap.exists() ? snap.data() : null;
  }

  async esAdmin(uid: string): Promise<boolean> {
    try {
      const usuario = await this.getDocument(`usuarios/${uid}`);
      return usuario?.['role'] === 'admin';
    } catch (error) {
      console.error('Error obteniendo rol:', error);
      return false;
    }
  }

  // ==========================================
  // 2. FUNCIONES DE MASCOTAS (CRUD Completo)
  // ==========================================

  crearMascota(mascota: Mascota) {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return addDoc(mascotaRef, mascota);
  }

  obtenerMascotas(): Observable<Mascota[]> {
    const mascotaRef = collection(this.firestore, 'mascotas');
    return collectionData(mascotaRef, { idField: 'id' }) as Observable<Mascota[]>;
  }

  async obtenerMascota(id: string): Promise<Mascota | null> {
    const datos = await this.getDocument(`mascotas/${id}`);
    return datos ? ({ ...datos, id } as Mascota) : null;
  }

  actualizarMascota(id: string, mascota: Partial<Mascota>) {
    const mascotaDocRef = doc(this.firestore, `mascotas/${id}`);
    return updateDoc(mascotaDocRef, mascota);
  }

  eliminarMascota(id: string) {
    const mascotaDocRef = doc(this.firestore, `mascotas/${id}`);
    return deleteDoc(mascotaDocRef);
  }

  // ==========================================
  // 3. FUNCIONES DE SOLICITUDES
  // ==========================================

  crearSolicitud(solicitud: Solicitud) {
    const solicitudRef = collection(this.firestore, 'solicitudes');
    return addDoc(solicitudRef, solicitud);
  }

  obtenerSolicitudes(): Observable<Solicitud[]> {
    const solicitudesRef = collection(this.firestore, 'solicitudes');
    return collectionData(solicitudesRef, { idField: 'id' }) as Observable<Solicitud[]>;
  }

  eliminarSolicitud(id: string) {
    const solicitudDocRef = doc(this.firestore, `solicitudes/${id}`);
    return deleteDoc(solicitudDocRef);
  }
}
