import { Component, OnInit } from '@angular/core';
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
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personAddOutline } from 'ionicons/icons';

import { FirebaseService } from '../../services/firebase.service';
import { Curso } from '../../models/curso.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-inscripcion',
  templateUrl: './inscripcion.page.html',
  styleUrl: './inscripcion.page.scss',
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
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon
  ]
})
export class InscripcionPage implements OnInit {

  cursos: Curso[] = [];

  usuario: Usuario = {
    nombre: '',
    correo: '',
    telefono: '',
    cursoId: '',
    cursoNombre: '',
    fechaInscripcion: ''
  };

  constructor(
    private firebaseService: FirebaseService,
    private alertController: AlertController
  ) {
    addIcons({ personAddOutline });
  }

  ngOnInit() {
    this.firebaseService.obtenerCursos(cursos => {
      this.cursos = cursos;
    });
  }

  seleccionarCurso() {
    const cursoSeleccionado = this.cursos.find(curso => curso.id === this.usuario.cursoId);
    this.usuario.cursoNombre = cursoSeleccionado ? cursoSeleccionado.nombre : '';
  }

  async inscribir() {
    if (
      !this.usuario.nombre ||
      !this.usuario.correo ||
      !this.usuario.telefono ||
      !this.usuario.cursoId
    ) {
      await this.mostrarAlerta('Campos incompletos', 'Debes completar todos los campos.');
      return;
    }

    this.usuario.fechaInscripcion = new Date().toLocaleDateString();

    await this.firebaseService.inscribirUsuario(this.usuario);

    this.usuario = {
      nombre: '',
      correo: '',
      telefono: '',
      cursoId: '',
      cursoNombre: '',
      fechaInscripcion: ''
    };

    await this.mostrarAlerta('Inscripción exitosa', 'El usuario fue inscrito correctamente.');
  }

  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['Aceptar']
    });

    await alert.present();
  }
}