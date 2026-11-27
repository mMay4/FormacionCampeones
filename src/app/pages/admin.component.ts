import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminContentInput, AdminContentType, AdminService } from '../shared/admin.service';
import { EventItem } from '../shared/content.data';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-admin',
  standalone:true,
  imports:[FormsModule],
  styles:[`
.admin-content-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 18px;
  padding: 6px;
  border: 1px solid rgba(0, 0, 102, .08);
  border-radius: 14px;
  background: #f7f9fc;
  flex-wrap: wrap;
  min-width: 0;
}

.admin-content-filter button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 40px;
  padding: 9px 14px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--blue);
  font: inherit;
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
  flex: 0 1 auto;
  cursor: pointer;
  transition: background-color .2s ease, color .2s ease, transform .2s ease, box-shadow .2s ease;
}

.admin-content-filter button span {
  display: inline-grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(0, 0, 102, .08);
  color: inherit;
  font-size: 11px;
}

.admin-content-filter button:hover {
  background: #fff;
  box-shadow: 0 5px 14px rgba(0, 0, 102, .08);
  transform: translateY(-1px);
}

.admin-content-filter button.active {
  background: var(--orange);
  color: var(--blue);
  box-shadow: 0 6px 16px rgba(247, 147, 26, .22);
}

.admin-content-filter button.active span {
  background: rgba(0, 0, 102, .12);
}

.admin-filter-group:first-child h3 {
  margin-top: 4px;
}

.admin-filter-empty {
  padding: 22px 14px;
  border: 1px dashed #d8deea;
  border-radius: 12px;
  background: #fafbfd;
  color: #68708c;
  text-align: center;
  font-size: 13px;
}

@media (max-width: 600px) {
  .admin-content-filter {
    margin-inline: -2px;
  }

  .admin-content-filter button {
    min-width: 0;
    padding-inline: 12px;
  }
}
.admin-content-filter button:focus-visible { outline: 2px solid #000066; outline-offset: 2px; }

  `],
  template:`
  <section class="admin-page section-light">
    <div class="admin-hero-card">
      <div>
        <span class="eyebrow">PANEL DE ADMINISTRACIÓN</span>
        <h1>Gestión de Formación de Campeones</h1>
        <p>Administra el contenido visible de la plataforma, eventos, usuarios, membresías y registros de pago desde un solo espacio.</p>
      </div>
      <button class="outline admin-logout" type="button" (click)="logout()"><span class="material-icons">logout</span> Cerrar sesión</button>
    </div>

    @if(message){
      <div class="success-banner"><span class="material-icons">check_circle</span>{{message}}</div>
    }

    <div class="admin-stats">
      <article><span class="material-icons">groups</span><div><strong>{{session.users.length}}</strong><small>Usuarios</small></div></article>
      <article><span class="material-icons">workspace_premium</span><div><strong>{{activeMembers}}</strong><small>Membresías activas</small></div></article>
      <article><span class="material-icons">play_circle</span><div><strong>{{totalContent}}</strong><small>Contenidos</small></div></article>
      <article><span class="material-icons">event</span><div><strong>{{admin.events.length}}</strong><small>Eventos</small></div></article>
    </div>

    <nav class="admin-tabs" aria-label="Secciones del administrador">
      <button [class.active]="tab==='content'" (click)="tab='content'">Contenido</button>
      <button [class.active]="tab==='events'" (click)="tab='events'">Eventos</button>
      <button [class.active]="tab==='users'" (click)="tab='users'">Usuarios</button>
      <button [class.active]="tab==='payments'" (click)="tab='payments'">Pagos</button>
    </nav>

    @if(tab==='content'){
      <div class="admin-two-col">
        <form class="admin-form-card" (ngSubmit)="saveContent()">
          <div class="admin-card-head">
            <div><span class="eyebrow">CONTENIDO</span><h2>{{editingContentId?'Editar':'Publicar'}} contenido</h2></div>
            @if(editingContentId){<button class="linkbtn" type="button" (click)="resetContentForm()">Cancelar</button>}
          </div>

          <label>Tipo de contenido</label>
          <select [(ngModel)]="contentType" name="contentType" (change)="syncContentType()">
            <option value="video">Video</option>
            <option value="transmission">Transmisión</option>
            <option value="blog">Artículo de blog</option>
          </select>

          <label>Título</label>
          <input [(ngModel)]="contentTitle" name="contentTitle" placeholder="Título del contenido">

          <label>Imagen</label>
          <input [(ngModel)]="contentImage" name="contentImage" placeholder="/images/archivo.jpg o URL">

          <label>Descripción</label>
          <textarea [(ngModel)]="contentDescription" name="contentDescription" rows="4" placeholder="Descripción breve"></textarea>

          @if(contentType==='video'){
            <div class="admin-form-row">
              <div><label>Duración</label><input [(ngModel)]="contentExtra" name="contentExtra" placeholder="15:00"></div>
              <div><label>Categoría</label><input [(ngModel)]="contentCategory" name="contentCategory" placeholder="Crecimiento"></div>
            </div>
          }

          @if(contentType==='transmission'){
            <label>Estado</label>
            <select [(ngModel)]="contentStatus" name="contentStatus">
              <option value="EN VIVO">EN VIVO</option>
              <option value="GRABADA">GRABADA</option>
              <option value="PRÓXIMAMENTE">PRÓXIMAMENTE</option>
            </select>
          }

          @if(contentType==='blog'){
            <label>Tiempo de lectura</label>
            <input [(ngModel)]="contentExtra" name="contentExtraBlog" placeholder="8 min">
          }

          @if(contentType!=='blog'){
            <label class="admin-check"><input type="checkbox" [(ngModel)]="contentPremium" name="contentPremium"> Marcar como contenido exclusivo</label>
          }

          <button class="primary full" type="submit">{{editingContentId?'GUARDAR CAMBIOS':'PUBLICAR CONTENIDO'}}</button>
        </form>

        <div class="admin-list-card">
          <div class="admin-card-head">
            <div><span class="eyebrow">PUBLICADOS</span><h2>Contenido de la plataforma</h2></div>
          </div>

          <div class="admin-content-filter" role="group" aria-label="Filtrar contenido publicado">
            <button type="button" [class.active]="contentFilter==='all'" [attr.aria-pressed]="contentFilter==='all'" (click)="contentFilter='all'">
              Todos <span>{{totalContent}}</span>
            </button>
            <button type="button" [class.active]="contentFilter==='video'" [attr.aria-pressed]="contentFilter==='video'" (click)="contentFilter='video'">
              Videos <span>{{admin.videos.length}}</span>
            </button>
            <button type="button" [class.active]="contentFilter==='transmission'" [attr.aria-pressed]="contentFilter==='transmission'" (click)="contentFilter='transmission'">
              Transmisiones <span>{{admin.transmissions.length}}</span>
            </button>
            <button type="button" [class.active]="contentFilter==='blog'" [attr.aria-pressed]="contentFilter==='blog'" (click)="contentFilter='blog'">
              Blog <span>{{admin.blogs.length}}</span>
            </button>
          </div>

          <div class="admin-content-groups">
            @if(contentFilter==='all' || contentFilter==='video'){
              <div class="admin-filter-group">
                <h3>Videos</h3>
                @if(admin.videos.length){
                  @for(item of admin.videos;track item.id){
                    <div class="admin-item-row">
                      <img [src]="item.image" [alt]="item.title">
                      <div><b>{{item.title}}</b><small>{{item.category}} · {{item.duration}}</small></div>
                      <span class="admin-status" [class.premium]="item.premium">{{item.premium?'Exclusivo':'Público'}}</span>
                      <div class="admin-row-actions">
                        <button type="button" title="Editar" (click)="editVideo(item.id)"><span class="material-icons">edit</span></button>
                        <button type="button" title="Cambiar acceso" (click)="togglePremium('video',item.id)"><span class="material-icons">workspace_premium</span></button>
                        <button type="button" title="Eliminar" (click)="removeContent('video',item.id)"><span class="material-icons">delete_outline</span></button>
                      </div>
                    </div>
                  }
                } @else {
                  <div class="admin-filter-empty">No hay videos publicados.</div>
                }
              </div>
            }

            @if(contentFilter==='all' || contentFilter==='transmission'){
              <div class="admin-filter-group">
                <h3>Transmisiones</h3>
                @if(admin.transmissions.length){
                  @for(item of admin.transmissions;track item.id){
                    <div class="admin-item-row">
                      <img [src]="item.image" [alt]="item.title">
                      <div><b>{{item.title}}</b><small>{{item.status}}</small></div>
                      <span class="admin-status" [class.premium]="item.premium">{{item.premium?'Exclusivo':'Público'}}</span>
                      <div class="admin-row-actions">
                        <button type="button" title="Editar" (click)="editTransmission(item.id)"><span class="material-icons">edit</span></button>
                        <button type="button" title="Cambiar acceso" (click)="togglePremium('transmission',item.id)"><span class="material-icons">workspace_premium</span></button>
                        <button type="button" title="Eliminar" (click)="removeContent('transmission',item.id)"><span class="material-icons">delete_outline</span></button>
                      </div>
                    </div>
                  }
                } @else {
                  <div class="admin-filter-empty">No hay transmisiones publicadas.</div>
                }
              </div>
            }

            @if(contentFilter==='all' || contentFilter==='blog'){
              <div class="admin-filter-group">
                <h3>Blog</h3>
                @if(admin.blogs.length){
                  @for(item of admin.blogs;track item.id){
                    <div class="admin-item-row">
                      <img [src]="item.image" [alt]="item.title">
                      <div><b>{{item.title}}</b><small>{{item.reading}}</small></div>
                      <span class="admin-status">Público</span>
                      <div class="admin-row-actions">
                        <button type="button" title="Editar" (click)="editBlog(item.id)"><span class="material-icons">edit</span></button>
                        <button type="button" title="Eliminar" (click)="removeContent('blog',item.id)"><span class="material-icons">delete_outline</span></button>
                      </div>
                    </div>
                  }
                } @else {
                  <div class="admin-filter-empty">No hay artículos publicados.</div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }

    @if(tab==='events'){
      <div class="admin-two-col">
        <form class="admin-form-card" (ngSubmit)="saveEvent()">
          <div class="admin-card-head">
            <div><span class="eyebrow">EVENTOS</span><h2>{{eventId?'Editar':'Crear'}} evento</h2></div>
            @if(eventId){<button class="linkbtn" type="button" (click)="resetEventForm()">Cancelar</button>}
          </div>
          <label>Título</label><input [(ngModel)]="eventTitle" name="eventTitle" placeholder="Nombre del evento">
          <label>Imagen</label><input [(ngModel)]="eventImage" name="eventImage" placeholder="/images/evento.jpg o URL">
          <div class="admin-form-row">
            <div><label>Fecha</label><input [(ngModel)]="eventDate" name="eventDate" placeholder="Sábado 15 de Julio"></div>
            <div><label>Horario</label><input [(ngModel)]="eventTime" name="eventTime" placeholder="16:00 - 18:00"></div>
          </div>
          <div class="admin-form-row">
            <div><label>Lugar</label><input [(ngModel)]="eventPlace" name="eventPlace" placeholder="Salón Principal"></div>
            <div><label>Precio (Bs)</label><input [(ngModel)]="eventPrice" name="eventPrice" type="number" min="0"></div>
          </div>
          <label>Descripción</label><textarea [(ngModel)]="eventDescription" name="eventDescription" rows="4"></textarea>
          <label class="admin-check"><input type="checkbox" [(ngModel)]="eventFeatured" name="eventFeatured"> Mostrar como próximo evento</label>
          <button class="primary full">{{eventId?'GUARDAR CAMBIOS':'CREAR EVENTO'}}</button>
        </form>

        <div class="admin-list-card">
          <div class="admin-card-head"><div><span class="eyebrow">AGENDA</span><h2>Eventos publicados</h2></div></div>
          @for(item of admin.events;track item.id){
            <div class="admin-event-row">
              <img [src]="item.image" [alt]="item.title">
              <div><b>{{item.title}}</b><small>{{item.date}} · {{item.place}} · Bs {{item.price}}</small></div>
              @if(item.featured){<span class="admin-featured">Próximo</span>}
              <div class="admin-row-actions">
                <button type="button" title="Editar" (click)="editEvent(item.id)"><span class="material-icons">edit</span></button>
                <button type="button" title="Destacar" (click)="featureEvent(item.id)"><span class="material-icons">star_outline</span></button>
                <button type="button" title="Eliminar" (click)="removeEvent(item.id)"><span class="material-icons">delete_outline</span></button>
              </div>
            </div>
          }
        </div>
      </div>
    }

    @if(tab==='users'){
      <div class="admin-list-card admin-wide-card">
        <div class="admin-card-head"><div><span class="eyebrow">CUENTAS</span><h2>Usuarios y membresías</h2></div><span>{{session.users.length}} registrados</span></div>
        @if(session.users.length){
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Usuario</th><th>Correo</th><th>Plan</th><th>Acción</th></tr></thead>
              <tbody>
                @for(user of session.users;track user.email){
                  <tr>
                    <td>{{user.name}}</td>
                    <td>{{user.email}}</td>
                    <td><span class="admin-status" [class.premium]="user.plan==='Campeón en Ascenso'">{{user.plan}}</span></td>
                    <td><button class="outline admin-small-btn" type="button" (click)="toggleUserPlan(user.email,user.plan)">{{user.plan==='Campeón'?'ACTIVAR MEMBRESÍA':'CAMBIAR A CAMPEÓN'}}</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <div class="admin-empty"><span class="material-icons">person_search</span><p>Los usuarios que se registren o inicien sesión aparecerán aquí.</p></div>
        }
      </div>
    }

    @if(tab==='payments'){
      <div class="admin-list-card admin-wide-card">
        <div class="admin-card-head"><div><span class="eyebrow">MOVIMIENTOS</span><h2>Registro de pagos</h2></div><span>{{session.payments.length}} movimientos</span></div>
        @if(session.payments.length){
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>ID</th><th>Concepto</th><th>Usuario</th><th>Método</th><th>Monto</th></tr></thead>
              <tbody>
                @for(payment of session.payments;track payment.id){
                  <tr><td>{{payment.id}}</td><td>{{payment.concept}}</td><td>{{payment.email || 'Invitado'}}</td><td>{{payment.method}}</td><td><b>Bs {{payment.amount}}</b></td></tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <div class="admin-empty"><span class="material-icons">receipt_long</span><p>Las compras de membresías y entradas aparecerán en este registro.</p></div>
        }
      </div>
    }
  </section>`
})
export class AdminComponent {
  tab:'content'|'events'|'users'|'payments'='content';
  contentFilter:'all'|'video'|'transmission'|'blog'='all';
  message='';

  contentType:AdminContentType='video';
  editingContentId='';
  contentTitle='';
  contentImage='';
  contentDescription='';
  contentExtra='15:00';
  contentCategory='Crecimiento';
  contentStatus:'EN VIVO'|'GRABADA'|'PRÓXIMAMENTE'='PRÓXIMAMENTE';
  contentPremium=false;

  eventId='';
  eventTitle='';
  eventImage='';
  eventDate='';
  eventTime='';
  eventPlace='';
  eventPrice=80;
  eventDescription='';
  eventFeatured=false;

  constructor(public admin:AdminService,public session:SessionService,private router:Router){}

  get activeMembers():number { return this.session.users.filter(x=>x.plan==='Campeón en Ascenso').length; }
  get totalContent():number { return this.admin.videos.length+this.admin.transmissions.length+this.admin.blogs.length; }

  syncContentType():void {
    this.contentExtra=this.contentType==='video'?'15:00':this.contentType==='blog'?'8 min':'';
    this.contentPremium=false;
  }

  saveContent():void {
    if(!this.contentTitle.trim() || !this.contentImage.trim() || !this.contentDescription.trim()){
      this.message='Completa título, imagen y descripción.';
      return;
    }
    const input:AdminContentInput={
      id:this.editingContentId||undefined,
      type:this.contentType,
      title:this.contentTitle.trim(),
      image:this.contentImage.trim(),
      description:this.contentDescription.trim(),
      extra:this.contentExtra.trim(),
      category:this.contentCategory.trim(),
      status:this.contentStatus,
      premium:this.contentPremium
    };
    this.admin.saveContent(input);
    this.message=this.editingContentId?'Contenido actualizado correctamente.':'Contenido publicado correctamente.';
    this.resetContentForm();
  }

  editVideo(id:string):void {
    const item=this.admin.videos.find(x=>x.id===id); if(!item) return;
    this.contentType='video'; this.editingContentId=item.id; this.contentTitle=item.title; this.contentImage=item.image; this.contentDescription=item.description; this.contentExtra=item.duration; this.contentCategory=item.category; this.contentPremium=!!item.premium; window.scrollTo({top:250,behavior:'smooth'});
  }

  editTransmission(id:string):void {
    const item=this.admin.transmissions.find(x=>x.id===id); if(!item) return;
    this.contentType='transmission'; this.editingContentId=item.id; this.contentTitle=item.title; this.contentImage=item.image; this.contentDescription=item.description; this.contentStatus=item.status; this.contentExtra=''; this.contentPremium=!!item.premium; window.scrollTo({top:250,behavior:'smooth'});
  }

  editBlog(id:string):void {
    const item=this.admin.blogs.find(x=>x.id===id); if(!item) return;
    this.contentType='blog'; this.editingContentId=item.id; this.contentTitle=item.title; this.contentImage=item.image; this.contentDescription=item.excerpt; this.contentExtra=item.reading; this.contentPremium=false; window.scrollTo({top:250,behavior:'smooth'});
  }

  resetContentForm():void {
    this.editingContentId=''; this.contentTitle=''; this.contentImage=''; this.contentDescription=''; this.contentExtra=this.contentType==='video'?'15:00':this.contentType==='blog'?'8 min':''; this.contentCategory='Crecimiento'; this.contentStatus='PRÓXIMAMENTE'; this.contentPremium=false;
  }

  removeContent(type:AdminContentType,id:string):void { this.admin.removeContent(type,id); this.message='Contenido eliminado.'; }
  togglePremium(type:'video'|'transmission',id:string):void { this.admin.togglePremium(type,id); this.message='Acceso del contenido actualizado.'; }

  saveEvent():void {
    if(!this.eventTitle.trim() || !this.eventImage.trim() || !this.eventDate.trim()){
      this.message='Completa al menos título, imagen y fecha del evento.';
      return;
    }
    const event:EventItem={id:this.eventId,title:this.eventTitle.trim(),image:this.eventImage.trim(),date:this.eventDate.trim(),time:this.eventTime.trim(),place:this.eventPlace.trim(),price:Number(this.eventPrice)||0,description:this.eventDescription.trim(),featured:this.eventFeatured};
    const id=this.admin.saveEvent(event);
    if(this.eventFeatured) this.admin.setFeaturedEvent(id);
    this.message=this.eventId?'Evento actualizado correctamente.':'Evento creado correctamente.';
    this.resetEventForm();
  }

  editEvent(id:string):void {
    const item=this.admin.events.find(x=>x.id===id); if(!item) return;
    this.eventId=item.id; this.eventTitle=item.title; this.eventImage=item.image; this.eventDate=item.date; this.eventTime=item.time; this.eventPlace=item.place; this.eventPrice=item.price; this.eventDescription=item.description; this.eventFeatured=!!item.featured; window.scrollTo({top:250,behavior:'smooth'});
  }

  resetEventForm():void { this.eventId=''; this.eventTitle=''; this.eventImage=''; this.eventDate=''; this.eventTime=''; this.eventPlace=''; this.eventPrice=80; this.eventDescription=''; this.eventFeatured=false; }
  removeEvent(id:string):void { this.admin.removeEvent(id); this.message='Evento eliminado.'; }
  featureEvent(id:string):void { this.admin.setFeaturedEvent(id); this.message='El próximo evento fue actualizado.'; }

  toggleUserPlan(email:string,current:'Campeón'|'Campeón en Ascenso'):void {
    this.session.setUserPlan(email,current==='Campeón'?'Campeón en Ascenso':'Campeón');
    this.message='Membresía del usuario actualizada.';
  }

  logout():void { this.session.logout(); this.router.navigate(['/']); }
}
