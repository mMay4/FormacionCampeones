import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-comunidad',
  standalone:true,
  template:`
  <section class="hero small" [style.background-image]="'url('+a.hero+')'">
    <div class="hero-shade"></div>
    <div class="hero-copy"><span>DONDE LOS</span><strong>CAMPEONES</strong><em>SE FORMAN</em></div>
  </section>

  <section class="community-image"><img [src]="a.comunidad" alt="Comunidad Formación de Campeones"></section>

  <section class="community-copy">
    <span class="eyebrow light">COMUNIDAD</span>
    <h1>Crecer acompañado también es avanzar</h1>
    <p>El camino al éxito no se recorre solo. En nuestra comunidad de Formación de Campeones encontrarás un espacio para conectar con emprendedores, profesionales y personas enfocadas en su desarrollo personal.</p>

    @if(!s.user){
      <button class="primary" (click)="login()">CREAR CUENTA PARA UNIRME</button>
    } @else if(!s.isSubscriber){
      <div class="community-gate">
        <span class="material-icons">workspace_premium</span>
        <p>El grupo privado forma parte de la membresía <b>Campeón en Ascenso</b>.</p>
        <button class="primary" (click)="subscribe()">SER UN CAMPEÓN</button>
      </div>
    } @else if(!s.isCommunityMember){
      <button class="primary" (click)="join()">UNIRME AL GRUPO</button>
    } @else {
      <div class="community-member-panel">
        <p class="joined"><span class="material-icons">check_circle</span> Ya perteneces a la comunidad de Formación de Campeones.</p>
        <a class="primary social-entry" href="https://www.whatsapp.com/" target="_blank" rel="noopener"><span class="material-icons">chat</span> ENTRAR AL GRUPO</a>
      </div>
    }
  </section>`
})
export class ComunidadComponent {
  a=ASSETS;
  constructor(public s:SessionService,private r:Router){}
  login():void{this.r.navigate(['/sesion'],{queryParams:{mode:'register',return:'comunidad'}})}
  subscribe():void{this.r.navigate(['/suscripcion'],{queryParams:{return:'comunidad'}})}
  join():void{this.s.joinCommunity()}
}
