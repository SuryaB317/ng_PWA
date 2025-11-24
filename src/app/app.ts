import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Offline } from './pages/offline/offline';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Offline],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('PWA-demo');

  isOffline = !navigator.onLine;

ngOnInit() {
  window.addEventListener('online', () => this.isOffline = false);
  window.addEventListener('offline', () => this.isOffline = true);
}

}
