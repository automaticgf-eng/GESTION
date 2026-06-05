import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logInOutline, peopleOutline, addCircleOutline, searchOutline } from 'ionicons/icons';

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.page.html',
  standalone: true,
  imports: [
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButton, IonIcon
  ]
})
export class GestionPage {
  constructor() {
    addIcons({ logInOutline, peopleOutline, addCircleOutline, searchOutline });
  }
}