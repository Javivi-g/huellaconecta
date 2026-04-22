import { Component, inject } from '@angular/core'; // Añadimos inject
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Platform, NavController } from '@ionic/angular'; // Importamos herramientas de navegación

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true, // Aseguramos que sea standalone si lo estás usando así
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {

  private platform = inject(Platform);
  private navCtrl = inject(NavController);

  constructor() {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      // 🚀 Configuración del botón físico de Android
      this.platform.backButton.subscribeWithPriority(10, () => {
        // En lugar de salir de la app, intenta volver a la página anterior
        this.navCtrl.back();
      });
    });
  }
}
