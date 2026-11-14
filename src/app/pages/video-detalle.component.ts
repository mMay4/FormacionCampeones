import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VIDEOS, VideoItem } from '../shared/content.data';
import { SimPlayerComponent } from '../shared/sim-player.component';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-video-detalle',
  standalone:true,
  imports:[RouterLink,SimPlayerComponent],
  template:`
    @if (video) {
      <section class="watch-page">
        <div class="watch-main">
          <app-sim-player
            [poster]="video.image"
            [title]="video.title"
            [locked]="!!video.premium && !session.isSubscriber"
            (subscribe)="goSubscribe()">
          </app-sim-player>

          <div class="watch-info">
            <div class="content-chip-row">
              <span class="content-chip">{{video.category}}</span>
              @if(video.premium){<span class="premium-chip"><span class="material-icons">workspace_premium</span> Exclusivo</span>}
            </div>
            <h1>{{video.title}}</h1>
            <div class="watch-meta">
              <span><span class="material-icons">schedule</span> {{video.duration}}</span>
              <span><span class="material-icons">visibility</span> 1.2K visualizaciones</span>
            </div>
            <p>{{video.description}}</p>

            <div class="watch-actions">
              <button class="outline compact" type="button" (click)="save()">
                <span class="material-icons">{{session.isSaved('video',video.id) ? 'bookmark' : 'bookmark_border'}}</span>
                {{session.isSaved('video',video.id) ? 'Guardado' : 'Guardar'}}
              </button>
              <button class="outline compact" type="button">
                <span class="material-icons">share</span> Compartir
              </button>
              @if(video.premium && !session.isSubscriber){
                <button class="primary compact-primary" type="button" (click)="goSubscribe()">SER UN CAMPEÓN</button>
              }
            </div>
          </div>
        </div>

        <aside class="watch-sidebar">
          <div class="sidebar-heading"><h2>Siguiente</h2><a routerLink="/contenido">Ver todos</a></div>
          @for(item of recommendations; track item.id){
            <a class="side-media" [routerLink]="['/video',item.id]">
              <div>
                <img [src]="item.image" [alt]="item.title">
                <span>{{item.duration}}</span>
                @if(item.premium && !session.isSubscriber){<i class="side-lock material-icons">lock</i>}
              </div>
              <section>
                <h3>{{item.title}}</h3>
                <p>{{item.category}}</p>
                @if(item.premium && !session.isSubscriber){<small>Contenido exclusivo</small>}
              </section>
            </a>
          }
        </aside>
      </section>
    }
  `
})
export class VideoDetalleComponent implements OnInit {
  video?:VideoItem;
  recommendations:VideoItem[]=[];
  constructor(private route:ActivatedRoute,private router:Router,public session:SessionService){}
  ngOnInit():void {
    this.route.paramMap.subscribe(params=>{
      const id=params.get('id');
      this.video=VIDEOS.find(v=>v.id===id)??VIDEOS[0];
      this.recommendations=VIDEOS.filter(v=>v.id!==this.video?.id).slice(0,6);
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  goSubscribe():void {
    if(!this.video) return;
    this.router.navigate(['/suscripcion'],{queryParams:{return:'video/'+this.video.id}});
  }
  save():void {
    if(!this.video) return;
    if(!this.session.user){
      this.router.navigate(['/sesion'],{queryParams:{mode:'login',return:'video/'+this.video.id}});
      return;
    }
    this.session.toggleSaved('video',this.video.id);
  }
}
