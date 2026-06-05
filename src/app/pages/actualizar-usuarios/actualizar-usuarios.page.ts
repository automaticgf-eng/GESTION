import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  IonIcon
} from '@ionic/angular/standalone';

import { FirebaseService } from '../../services/firebase.service';
import { Usuario } from '../../models/usuario.model';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-actualizar-usuarios',
  templateUrl: './actualizar-usuarios.page.html',
  styleUrl: './actualizar-usuarios.page.scss',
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
export class ActualizarUsuariosPage implements OnInit {

  id = '';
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
    private route: ActivatedRoute,
    private router: Router,
    private firebaseService: FirebaseService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.firebaseService.obtenerCursos(cursos => {
      this.cursos = cursos;
    });

    this.firebaseService.obtenerUsuarios(usuarios => {
      const usuarioEncontrado = usuarios.find(usuario => usuario.id === this.id);

      if (usuarioEncontrado) {
        this.usuario = usuarioEncontrado;
      }
    });
  }

  seleccionarCurso() {
    const cursoSeleccionado = this.cursos.find(curso => curso.id === this.usuario.cursoId);
    this.usuario.cursoNombre = cursoSeleccionado ? cursoSeleccionado.nombre : '';
  }

  async actualizar() {
    await this.firebaseService.actualizarUsuario(this.id, this.usuario);
    this.router.navigateByUrl('/gestion/usuarios');
  }
}