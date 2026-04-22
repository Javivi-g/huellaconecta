import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  addDoc, 
  collectionData, 
  doc, 
  updateDoc, 
  deleteDoc,
  getDoc,       // 👈 Añadido para leer documentos individuales
  getFirestore  // 👈 Añadido para obtener la instancia de la base de datos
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

  /**
   * 🚀 NUEVA FUNCIÓN: Obtiene un documento específico (Útil para ROLES)
   * @param path Ruta del documento, ej: 'usuarios/UID_DEL_USUARIO'
   */
  async getDocument(path: string) {
    const snap = await getDoc(doc(getFirestore(), path));
    return snap.exists() ? snap.data() : null;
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

  actualizarMascota(id: string, mascota: any) {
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

  crearSolicitud(solicitud: any) {
    const solicitudRef = collection(this.firestore, 'solicitudes');
    return addDoc(solicitudRef, solicitud);
  }

  obtenerSolicitudes(): Observable<any[]> {
    const solicitudesRef = collection(this.firestore, 'solicitudes');
    return collectionData(solicitudesRef, { idField: 'id' }) as Observable<any[]>;
  }

  eliminarSolicitud(id: string) {
    const solicitudDocRef = doc(this.firestore, `solicitudes/${id}`);
    return deleteDoc(solicitudDocRef);
  }
}
