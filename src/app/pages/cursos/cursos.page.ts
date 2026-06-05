import { Component, OnInit } from '@angular/core';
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
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bookOutline } from 'ionicons/icons';

import { FirebaseService } from '../../services/firebase.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.page.html',
  styleUrl: './cursos.page.scss',
  standalone: true,
  imports: [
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
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon
  ]
})
export class CursosPage implements OnInit {

  cursos: Curso[] = [];

  constructor(private firebaseService: FirebaseService) {
    addIcons({ bookOutline });
  }

  ngOnInit() {
    this.firebaseService.obtenerCursos(cursos => {
      this.cursos = cursos;
    });
  }
}