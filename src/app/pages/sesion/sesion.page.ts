import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonIcon,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  AlertController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-sesion',
  templateUrl: './sesion.page.html',
  styleUrl: './sesion.page.scss',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon
  ]
})
export class SesionPage {

  usuario = '';
  clave = '';

  usuarioAdmin = 'admin';
  claveAdmin = '12345';

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  async ingresar() {
    if (this.usuario === this.usuarioAdmin && this.clave === this.claveAdmin) {
      this.router.navigateByUrl('/gestion/usuarios');
    } else {
      const alert = await this.alertController.create({
        header: 'Acceso denegado',
        message: 'Usuario o contraseña incorrectos.',
        buttons: ['Aceptar']
      });

      await alert.present();
    }
  }
}