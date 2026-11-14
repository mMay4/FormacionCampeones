import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TRANSMISSIONS, TransmissionItem } from '../shared/content.data';
import { SimPlayerComponent } from '../shared/sim-player.component';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-transmision-detalle',
  standalone:true,
  imports:[RouterLink,SimPlayerComponent],
  template:`
    @if(item){
      <section class="watch-page transmission-watch">
        <div class="watch-main">
          <div class="live-status" [class.offline]="item.status!=='EN VIVO'"><i></i>{{item.status}}</div>
          <app-sim-player
            [poster]="item.image"
            [title]="item.title"
            [locked]="!!item.premium && !session.isSubscriber"
            (subscribe)="goSubscribe()">
          </app-sim-player>

          <div class="watch-info">
            <div class="content-chip-row">
              <span class="content-chip">TRANSMISIÓN</span>
              @if(item.premium){<span class="premium-chip"><span class="material-icons">workspace_premium</span> Exclusivo</span>}
            </div>
            <h1>{{item.title}}</h1>
            <p>{{item.description}}</p>
            <div class="watch-actions">
              <button class="outline compact" type="button" (click)="save()">
                <span class="material-icons">{{session.isSaved('transmission',item.id) ? 'bookmark' : 'bookmark_border'}}</span>
                {{session.isSaved('transmission',item.id) ? 'Guardado' : 'Guardar'}}
              </button>
              <button class="outline compact" type="button"><span class="material-icons">thumb_up</span> Me gusta</button>
              <button class="outline compact" type="button"><span class="material-icons">share</span> Compartir</button>
              @if(item.premium && !session.isSubscriber){
                <button class="primary compact-primary" type="button" (click)="goSubscribe()">SER UN CAMPEÓN</button>
              }
            </div>
          </div>
        </div>

        <aside class="watch-sidebar">
          <div class="sidebar-heading"><h2>Transmisiones</h2><a routerLink="/transmisiones">Ver todas</a></div>
          @for(x of recommendations;track x.id){
            <a class="side-media" [routerLink]="['/transmision',x.id]">
              <div>
                <img [src]="x.image" [alt]="x.title">
                <span class="status-mini">{{x.status}}</span>
                @if(x.premium && !session.isSubscriber){<i class="side-lock material-icons">lock</i>}
              </div>
              <section><h3>{{x.title}}</h3><p>{{x.description}}</p></section>
            </a>
          }
        </aside>
      </section>
    }
  `
})
export class TransmisionDetalleComponent implements OnInit {
  item?:TransmissionItem;
  recommendations:TransmissionItem[]=[];
  constructor(private route:ActivatedRoute,private router:Router,public session:SessionService){}
  ngOnInit():void{
    this.route.paramMap.subscribe(params=>{
      this.item=TRANSMISSIONS.find(x=>x.id===params.get('id'))??TRANSMISSIONS[0];
      this.recommendations=TRANSMISSIONS.filter(x=>x.id!==this.item?.id);
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  goSubscribe():void{
    if(!this.item) return;
    this.router.navigate(['/suscripcion'],{queryParams:{return:'transmision/'+this.item.id}});
  }
  save():void {
    if(!this.item) return;
    if(!this.session.user){
      this.router.navigate(['/sesion'],{queryParams:{mode:'login',return:'transmision/'+this.item.id}});
      return;
    }
    this.session.toggleSaved('transmission',this.item.id);
  }
}
