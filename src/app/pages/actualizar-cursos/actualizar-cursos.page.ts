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
  IonTextarea,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

import { FirebaseService } from '../../services/firebase.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-actualizar-cursos',
  templateUrl: './actualizar-cursos.page.html',
  styleUrl: './actualizar-cursos.page.scss',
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
export class ActualizarCursosPage implements OnInit {

  id = '';

  curso: Curso = {
    nombre: '',
    descripcion: '',
    duracion: '',
    instructor: '',
    imagen: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private firebaseService: FirebaseService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.firebaseService.obtenerCursos(cursos => {
      const cursoEncontrado = cursos.find(curso => curso.id === this.id);

      if (cursoEncontrado) {
        this.curso = cursoEncontrado;
      }
    });
  }

  async actualizar() {
    await this.firebaseService.actualizarCurso(this.id, this.curso);
    this.router.navigateByUrl('/gestion/buscar-cursos');
  }
}