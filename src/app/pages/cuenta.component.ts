import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BLOGS, TRANSMISSIONS, VIDEOS } from '../shared/content.data';
import { SavedContentRecord, SessionService } from '../shared/session.service';

interface SavedViewItem {
  type:string;
  label:string;
  title:string;
  image:string;
  link:string;
}

@Component({
  selector:'app-cuenta',
  standalone:true,
  imports:[RouterLink],
  template:`
  <section class="account-page section-light">
    @if(notice){
      <div class="success-banner"><span class="material-icons">check_circle</span>{{notice}}</div>
    }

    @if(s.user;as u){
      <div class="account-card">
        <div class="avatar"><span class="material-icons">person</span></div>
        <div>
          <b class="eyebrow">MI CUENTA</b>
          <h1>{{u.name}}</h1>
          <p>{{u.email}}</p>
          <span class="plan">{{u.plan}}</span>
          @if(s.isCommunityMember){<p class="member-state"><span class="material-icons">groups</span> Miembro de la comunidad</p>}
        </div>
        <div class="account-actions">
          @if(!s.isSubscriber){
            <button class="primary" (click)="upgrade()">SER UN CAMPEÓN</button>
          } @else {
            <button class="primary" (click)="community()">IR A COMUNIDAD</button>
          }
          <button class="outline" (click)="logout()">CERRAR SESIÓN</button>
        </div>
      </div>

      <section class="saved-section">
        <div class="saved-head">
          <div><span class="eyebrow">MI BIBLIOTECA</span><h2>Contenido guardado</h2></div>
          <span>{{savedContent.length}} guardado{{savedContent.length===1?'':'s'}}</span>
        </div>

        @if(savedContent.length){
          <div class="saved-grid">
            @for(item of savedContent;track item.link){
              <a class="saved-card" [routerLink]="item.link">
                <img [src]="item.image" [alt]="item.title">
                <section>
                  <span>{{item.label}}</span>
                  <h3>{{item.title}}</h3>
                  <b>ABRIR <span class="material-icons">arrow_forward</span></b>
                </section>
              </a>
            }
          </div>
        } @else {
          <div class="saved-empty">
            <span class="material-icons">bookmark_border</span>
            <div><h3>Aún no tienes contenido guardado</h3><p>Guarda videos, transmisiones o artículos para encontrarlos aquí cuando vuelvas a iniciar sesión.</p></div>
            <a class="outline" routerLink="/contenido">EXPLORAR CONTENIDO</a>
          </div>
        }
      </section>

      @if(s.payments.length){
        <section class="payment-history">
          <h2>Historial de pagos</h2>
          @for(p of s.payments;track p.id){
            <div>
              <span class="material-icons">receipt_long</span>
              <section><b>{{p.concept}}</b><small>{{p.id}} · {{p.method}}</small></section>
              <strong>Bs {{p.amount}}</strong>
            </div>
          }
        </section>
      }
    } @else {
      <div class="account-card empty">
        <span class="material-icons huge">account_circle</span>
        <h1>Aún no has iniciado sesión</h1>
        <p>Ingresa o crea una cuenta para guardar contenido y acceder a tu perfil.</p>
        <button class="primary" (click)="go()">INICIAR SESIÓN</button>
      </div>
    }
  </section>`
})
export class CuentaComponent {
  notice='';
  constructor(public s:SessionService,private r:Router){ this.notice=this.s.consumeNotice(); }

  get savedContent():SavedViewItem[]{
    return this.s.saved.map(item=>this.resolveSaved(item)).filter((x):x is SavedViewItem=>!!x);
  }

  private resolveSaved(item:SavedContentRecord):SavedViewItem|null {
    if(item.type==='video'){
      const x=VIDEOS.find(v=>v.id===item.id);
      return x?{type:'video',label:'VIDEO',title:x.title,image:x.image,link:'/video/'+x.id}:null;
    }
    if(item.type==='transmission'){
      const x=TRANSMISSIONS.find(v=>v.id===item.id);
      return x?{type:'transmission',label:'TRANSMISIÓN',title:x.title,image:x.image,link:'/transmision/'+x.id}:null;
    }
    const x=BLOGS.find(v=>v.id===item.id);
    return x?{type:'blog',label:'BLOG',title:x.title,image:x.image,link:'/blog/'+x.id}:null;
  }

  go():void{this.r.navigate(['/sesion'],{queryParams:{mode:'login'}})}
  upgrade():void{this.r.navigate(['/suscripcion'])}
  community():void{this.r.navigate(['/comunidad'])}
  logout():void{this.s.logout();this.r.navigate(['/'])}
}
