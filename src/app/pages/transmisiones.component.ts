import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { TRANSMISSIONS, TransmissionItem } from '../shared/content.data';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-transmisiones',
  standalone:true,
  imports:[RouterLink],
  template:`
    <section class="hero small" [style.background-image]="'url('+a.hero+')'">
      <div class="hero-shade"></div>
      <div class="hero-copy"><span>DONDE LOS</span><strong>CAMPEONES</strong><em>SE FORMAN</em></div>
    </section>

    <nav class="tabs">
      <a routerLink="/contenido">Videos</a>
      <a class="active orange" routerLink="/transmisiones">Transmisiones</a>
      <a routerLink="/blog">Blog</a>
    </nav>

    <section class="trans-page">
      <article class="featured featured-link featured-card">
        <div class="featured-img" [class.is-locked]="!!items[0].premium && !s.isSubscriber">
          <img [src]="items[0].image" [alt]="items[0].title">
          <span class="rec">● {{items[0].status}}</span>
          @if(items[0].premium && !s.isSubscriber){
            <div class="exclusive-overlay featured-lock">
              <span class="material-icons">workspace_premium</span>
              <strong>Transmisión exclusiva</strong>
              <button type="button" class="exclusive-button" (click)="subscribe(items[0])">SER UN CAMPEÓN</button>
            </div>
          } @else {
            <a class="thumb-hit" [routerLink]="['/transmision',items[0].id]" [attr.aria-label]="'Ver '+items[0].title"></a>
            <span class="material-icons playbig">play_circle</span>
          }
        </div>
        <a class="featured-copy" [routerLink]="['/transmision',items[0].id]">
          <span class="eyebrow">TRANSMISIÓN DESTACADA</span>
          <h1>{{items[0].title}}</h1>
          <p>{{items[0].description}}</p>
        </a>
      </article>

      <h2 class="section-title-inline">Más transmisiones</h2>
      <div class="trans-grid">
        @for(x of items.slice(1);track x.id){
          <article class="transmission-card">
            <div class="mini premium-thumb" [class.is-locked]="!!x.premium && !s.isSubscriber">
              <img [src]="x.image" [alt]="x.title">
              <span>{{x.status}}</span>
              @if(x.premium && !s.isSubscriber){
                <div class="exclusive-overlay small-overlay">
                  <span class="material-icons">workspace_premium</span>
                  <button type="button" class="exclusive-button" (click)="subscribe(x)">SER UN CAMPEÓN</button>
                </div>
              } @else {
                <a class="thumb-hit" [routerLink]="['/transmision',x.id]" [attr.aria-label]="'Ver '+x.title"></a>
                <span class="material-icons mini-play">play_circle</span>
              }
            </div>
            <a [routerLink]="['/transmision',x.id]">
              <h3>{{x.title}}</h3>
              <p>{{x.description}}</p>
            </a>
          </article>
        }
      </div>
    </section>`
})
export class TransmisionesComponent {
  a=ASSETS;
  items=TRANSMISSIONS;
  constructor(public s:SessionService, private router:Router){}
  subscribe(item:TransmissionItem):void {
    this.router.navigate(['/suscripcion'],{queryParams:{return:'transmision/'+item.id}});
  }
}
