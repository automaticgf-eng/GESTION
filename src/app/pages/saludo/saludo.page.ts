import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonCard,
  IonCardContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { schoolOutline } from 'ionicons/icons';

@Component({
  selector: 'app-saludo',
  templateUrl: './saludo.page.html',
  styleUrl: './saludo.page.scss',
  standalone: true,
  imports: [
    IonContent,
    IonCard,
    IonCardContent,
    IonIcon,
    IonSpinner
  ]
})
export class SaludoPage implements OnInit {

  constructor(private router: Router) {
    addIcons({ schoolOutline });
  }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigateByUrl('/inicio/cursos', { replaceUrl: true });
    }, 7000);
  }
}