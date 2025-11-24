import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-install-app',
  imports: [CommonModule],
  templateUrl: './install-app.html',
  styleUrl: './install-app.scss',
})
export class InstallApp {

  canInstall = false;
deferredPrompt: any;

ngOnInit() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    this.deferredPrompt = e;
    this.canInstall = true;
  });
}

installPWA() {
  this.deferredPrompt.prompt();
}

}
