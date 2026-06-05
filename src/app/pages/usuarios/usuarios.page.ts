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
import { trashOutline, createOutline, homeOutline, addCircleOutline, schoolOutline } from 'ionicons/icons';

import { FirebaseService } from '../../services/firebase.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.page.html',
  styleUrl: './usuarios.page.scss',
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
export class UsuariosPage implements OnInit {

  usuarios: Usuario[] = [];
  usuariosFiltrados: Usuario[] = [];
  busqueda = '';

  constructor(private firebaseService: FirebaseService) {
    addIcons({homeOutline,schoolOutline,createOutline,trashOutline,addCircleOutline});
  }

  ngOnInit() {
    this.firebaseService.obtenerUsuarios(usuarios => {
      this.usuarios = usuarios;
      this.usuariosFiltrados = usuarios;
    });
  }

  buscar() {
    const texto = this.busqueda.toLowerCase();

    this.usuariosFiltrados = this.usuarios.filter(usuario =>
      usuario.nombre.toLowerCase().includes(texto) ||
      usuario.correo.toLowerCase().includes(texto) ||
      usuario.cursoNombre.toLowerCase().includes(texto)
    );
  }

  eliminar(id: string | undefined) {
    if (id) {
      this.firebaseService.eliminarUsuario(id);
    }
  }
}