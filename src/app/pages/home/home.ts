import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CardModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  saved = false;

saveData() {
  localStorage.setItem('demo', 'Hello PrimeNG + PWA!');
  this.saved = true;
}

}
