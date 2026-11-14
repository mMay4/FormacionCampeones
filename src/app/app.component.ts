import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ASSETS } from './shared/assets';
import { SessionService } from './shared/session.service';

@Component({
  selector:'app-root',
  standalone:true,
  imports:[RouterOutlet,RouterLink,RouterLinkActive],
  template:`
  <div class="app-frame">
    <header class="topbar">
      <a class="brand" routerLink="/" (click)="open=false">
        <img [src]="logo" alt="Max Inversiones - Formación de Campeones">
      </a>

      <nav class="main-nav" [class.open]="open" aria-label="Navegación principal">
        <a routerLink="/" [routerLinkActiveOptions]="{exact:true}" routerLinkActive="active" (click)="open=false">INICIO</a>
        <a routerLink="/contenido" routerLinkActive="active" (click)="open=false">CONTENIDO</a>
        <a routerLink="/eventos" routerLinkActive="active" (click)="open=false">EVENTOS</a>
        <a routerLink="/comunidad" routerLinkActive="active" (click)="open=false">COMUNIDAD</a>
      </nav>

      <div class="topbar-actions">
        <button class="account-btn" [class.member]="session.isSubscriber" type="button" (click)="goAccount()" aria-label="Mi cuenta">
          <span class="material-icons">{{session.isSubscriber ? 'verified_user' : 'person_outline'}}</span>
        </button>
        <button class="menu-btn" type="button" (click)="open=!open" aria-label="Menú">
          <span class="material-icons">{{open?'close':'menu'}}</span>
        </button>
      </div>
    </header>

    <main><router-outlet></router-outlet></main>

    <footer class="site-footer">
      <a class="footer-logo" routerLink="/">
        <img [src]="logo" alt="Max Inversiones">
      </a>

      <div class="footer-social-block">
        <b>Redes Sociales</b>
        <p class="socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><span class="material-icons">photo_camera</span></a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><span class="material-icons">facebook</span></a>
          <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><span class="material-icons">smart_display</span></a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><span class="material-icons">music_note</span></a>
          <a href="https://www.whatsapp.com/" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><span class="material-icons">chat</span></a>
        </p>
      </div>

      <div>
        <b>Contacto</b>
        <a class="footer-pill footer-link" href="https://www.whatsapp.com/" target="_blank" rel="noopener">+000 00000000</a>
      </div>

      <div>
        <b>Ubicación</b>
        <span class="footer-pill">Av. Martín Cárdenas #32-A</span>
      </div>

      <small>Derechos reservados</small>
    </footer>
  </div>`
})
export class AppComponent {
  logo=ASSETS.logo;
  open=false;
  constructor(private router:Router, public session:SessionService){}
  goAccount():void { this.open=false; this.router.navigate(['/cuenta']); }
}
