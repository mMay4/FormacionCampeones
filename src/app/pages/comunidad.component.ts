import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { SessionService } from '../shared/session.service';

@Component({
  selector: 'app-comunidad',
  standalone: true,
  styleUrls: ['./comunidad.component.css'],
  template: `
    <section class="hero" [style.background-image]="'url(' + a.hero + ')'">
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <span>DONDE LOS</span>
        <strong>CAMPEONES</strong>
        <em>SE FORMAN</em>
      </div>
    </section>

    <div class="community-page">
      <section class="community-card" aria-labelledby="community-title">
        <img class="community-card-photo" [src]="a.comunidad" alt="Comunidad Formación de Campeones">
        <div class="community-card-shade" aria-hidden="true"></div>

        <div class="community-card-content">
          <span class="community-label">COMUNIDAD</span>
          <h1 id="community-title">Crecer acompañado también es avanzar</h1>
          <p class="community-description">El camino al éxito no se recorre solo. En nuestra comunidad de Formación de Campeones encontrarás un espacio para conectar con emprendedores, profesionales y personas enfocadas en su desarrollo personal.</p>

          <div class="community-actions">
            @if(!s.user){
              <button class="primary community-cta" type="button" (click)="login()">CREAR CUENTA PARA UNIRME</button>
            } @else if(!s.isSubscriber){
              <div class="community-access">
                <span class="material-icons" aria-hidden="true">workspace_premium</span>
                <p>El grupo privado forma parte de la membresía <b>Campeón en Ascenso</b>.</p>
                <button class="primary community-cta" type="button" (click)="subscribe()">SER UN CAMPEÓN</button>
              </div>
            } @else if(!s.isCommunityMember){
              <button class="primary community-cta" type="button" (click)="join()">UNIRME AL GRUPO</button>
            } @else {
              <div class="community-access">
                <p class="community-joined"><span class="material-icons" aria-hidden="true">check_circle</span> Ya perteneces a la comunidad de Formación de Campeones.</p>
                <a class="primary community-cta" href="https://www.whatsapp.com/" target="_blank" rel="noopener noreferrer"><span class="material-icons" aria-hidden="true">chat</span> ENTRAR AL GRUPO</a>
              </div>
            }
          </div>
        </div>
      </section>
    </div>
  `
})
export class ComunidadComponent {
  a = ASSETS;
  constructor(public s: SessionService, private r: Router) {}
  login(): void { this.r.navigate(['/sesion'], {queryParams: {mode: 'register', return: 'comunidad'}}); }
  subscribe(): void { this.r.navigate(['/suscripcion'], {queryParams: {return: 'comunidad'}}); }
  join(): void { this.s.joinCommunity(); }
}
