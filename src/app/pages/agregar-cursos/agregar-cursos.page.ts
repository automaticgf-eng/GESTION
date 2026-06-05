import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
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
  IonTextarea,
  IonButton,
  IonIcon,
  AlertController
} from '@ionic/angular/standalone';

import { FirebaseService } from '../../services/firebase.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-agregar-cursos',
  templateUrl: './agregar-cursos.page.html',
  styleUrl: './agregar-cursos.page.scss',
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
    IonTextarea,
    IonButton,
    IonIcon
  ]
})
export class AgregarCursosPage {

  curso: Curso = {
    nombre: '',
    descripcion: '',
    duracion: '',
    instructor: '',
    imagen: ''
  };

  constructor(
    private firebaseService: FirebaseService,
    private alertController: AlertController
  ) {}

  async guardar() {
    if (
      !this.curso.nombre ||
      !this.curso.descripcion ||
      !this.curso.duracion ||
      !this.curso.instructor
    ) {
      const alert = await this.alertController.create({
        header: 'Campos incompletos',
        message: 'Debes llenar todos los campos obligatorios.',
        buttons: ['Aceptar']
      });

      await alert.present();
      return;
    }

    await this.firebaseService.agregarCurso(this.curso);

    this.curso = {
      nombre: '',
      descripcion: '',
      duracion: '',
      instructor: '',
      imagen: ''
    };

    const alert = await this.alertController.create({
      header: 'Curso guardado',
      message: 'El curso fue creado correctamente.',
      buttons: ['Aceptar']
    });

    await alert.present();
  }
}