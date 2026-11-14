import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { VIDEOS, VideoItem } from '../shared/content.data';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-contenido',
  standalone:true,
  imports:[RouterLink],
  template:`
    <section class="hero small" [style.background-image]="'url('+a.hero+')'">
      <div class="hero-shade"></div>
      <div class="hero-copy"><span>DONDE LOS</span><strong>CAMPEONES</strong><em>SE FORMAN</em></div>
    </section>

    <nav class="tabs">
      <a class="active" routerLink="/contenido">Videos</a>
      <a routerLink="/transmisiones">Transmisiones</a>
      <a routerLink="/blog">Blog</a>
    </nav>

    <section class="library-heading">
      <div>
        <span class="eyebrow">CONTENIDO</span>
        <h1>Videos para seguir creciendo</h1>
        <p>Explora contenidos de motivación, liderazgo, disciplina y desarrollo personal. Los contenidos exclusivos se desbloquean con la membresía Campeón en Ascenso.</p>
      </div>
    </section>

    <section class="media-grid">
      @for(v of videos;track v.id){
        <article class="media-card">
          <div class="thumb premium-thumb" [class.is-locked]="!!v.premium && !s.isSubscriber">
            <img [src]="v.image" [alt]="v.title">
            <span class="duration">{{v.duration}}</span>

            @if(v.premium && !s.isSubscriber){
              <div class="exclusive-overlay">
                <span class="material-icons">workspace_premium</span>
                <strong>Contenido exclusivo</strong>
                <button type="button" class="exclusive-button" (click)="subscribe(v)">SER UN CAMPEÓN</button>
              </div>
            } @else {
              <a class="thumb-hit" [routerLink]="['/video',v.id]" [attr.aria-label]="'Ver '+v.title"></a>
              <span class="material-icons play">play_circle</span>
            }
          </div>

          <a class="media-title-link" [routerLink]="['/video',v.id]">
            <h3>{{v.title}}</h3>
          </a>
          <p class="media-category">{{v.category}}</p>
        </article>
      }
    </section>`
})
export class ContenidoComponent {
  a=ASSETS;
  videos=VIDEOS;
  constructor(public s:SessionService, private router:Router){}
  subscribe(video:VideoItem):void {
    this.router.navigate(['/suscripcion'],{queryParams:{return:'video/'+video.id}});
  }
}
