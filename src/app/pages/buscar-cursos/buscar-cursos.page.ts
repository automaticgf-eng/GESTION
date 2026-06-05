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
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline, createOutline, homeOutline, peopleOutline, addCircleOutline } from 'ionicons/icons';

import { FirebaseService } from '../../services/firebase.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-buscar-cursos',
  templateUrl: './buscar-cursos.page.html',
  styleUrl: './buscar-cursos.page.scss',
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
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon
  ]
})
export class BuscarCursosPage implements OnInit {

  cursos: Curso[] = [];
  cursosFiltrados: Curso[] = [];
  busqueda = '';

  constructor(private firebaseService: FirebaseService) {
    addIcons({addCircleOutline,peopleOutline,homeOutline,createOutline,trashOutline});
  }

  ngOnInit() {
    this.firebaseService.obtenerCursos(cursos => {
      this.cursos = cursos;
      this.cursosFiltrados = cursos;
    });
  }

  buscar() {
    const texto = this.busqueda.toLowerCase();

    this.cursosFiltrados = this.cursos.filter(curso =>
      curso.nombre.toLowerCase().includes(texto) ||
      curso.instructor.toLowerCase().includes(texto) ||
      curso.duracion.toLowerCase().includes(texto)
    );
  }

  eliminar(id: string | undefined) {
    if (id) {
      this.firebaseService.eliminarCurso(id);
    }
  }
}