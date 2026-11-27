import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { SessionService } from '../shared/session.service';
import { VIDEOS, BLOGS, EVENTS } from '../shared/content.data';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" [style.background-image]="'url(' + a.hero + ')'">
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <span>DONDE LOS</span>
        <strong>CAMPEONES</strong>
        <em>SE FORMAN</em>
      </div>
    </section>

    <section class="objective section-light">
      <img [src]="a.objetivo" alt="Nuestro objetivo">
      <div>
        <h2>NUESTRO OBJETIVO</h2>
        <p>
          En Max Inversiones, nuestra misión es impulsar tu crecimiento personal y profesional. 
          Buscamos que descubras tu máximo potencial a través de conferencias de alto impacto, 
          brindándote las herramientas necesarias para superar tus límites y convertirte en el campeón que estás destinado a ser.
        </p>
      </div>
    </section>

    <section class="memberships">
      <article>
        <h3>CAMPEÓN</h3>
        <p>
          Accede a nuestro blog público, mantente al día con las próximas novedades y descubre nuestro enfoque. 
          Es el primer paso para iniciar tu transformación.
        </p>
        <button class="primary" type="button" (click)="goRegister()">REGÍSTRATE</button>
      </article>
      <article>
        <h3>CAMPEÓN EN ASCENSO</h3>
        <p>
          Desbloquea contenido exclusivo, transmisiones especiales, acceso a la comunidad privada y beneficios en nuestros eventos.
        </p>
        <button class="primary" type="button" (click)="goSubscribe()">
          {{ s.isSubscriber ? 'VER MI SUSCRIPCIÓN' : 'SUSCRÍBETE' }}
        </button>
      </article>
    </section>

    <section class="home-tiles">
      <a routerLink="/contenido" [style.background-image]="'url(' + a.videosHome + ')'">VIDEOS</a>
      <a routerLink="/transmisiones" [style.background-image]="'url(' + a.transmisionesHome + ')'">TRANSMISIONES</a>
      <a routerLink="/blog" [style.background-image]="'url(' + a.blogHome + ')'">BLOGS</a>
    </section>

    <section class="home-featured">
      <div class="home-section-head">
        <div>
          <span class="eyebrow">CONTENIDO DESTACADO</span>
          <h2>Continúa tu crecimiento</h2>
        </div>
        <a routerLink="/contenido">
          Ver todos <span class="material-icons">arrow_forward</span>
        </a>
      </div>
      <div class="featured-content-grid">
        @for (v of featuredVideos; track v.id) {
          <a [routerLink]="['/video', v.id]">
            <div class="thumb">
              <img [src]="v.image">
              <span class="duration">{{ v.duration }}</span>
              <span class="material-icons play">play_circle</span>
            </div>
            <h3>{{ v.title }}</h3>
          </a>
        }
      </div>
    </section>

    <section class="next-event" [style.background-image]="'url(' + featuredEvent.image + ')'">
      <div class="event-shade"></div>
      <div>
        <h2>PRÓXIMO EVENTO</h2>
        <p>
          {{featuredEvent.description}}
        </p>
        <button class="primary" (click)="ticket = true">COMPRAR ENTRADAS</button>
      </div>
    </section>

    <section class="home-blog section-light">
      <div class="home-section-head">
        <div>
          <span class="eyebrow">NUEVAS LECTURAS</span>
          <h2>Desde el blog</h2>
        </div>
        <a routerLink="/blog">
          Ver publicaciones <span class="material-icons">arrow_forward</span>
        </a>
      </div>
      <div class="home-blog-grid">
        @for (x of featuredBlogs; track x.id) {
          <a [routerLink]="['/blog', x.id]">
            <img [src]="x.image">
            <section>
              <span>{{ x.reading }}</span>
              <h3>{{ x.title }}</h3>
              <p>{{ x.excerpt }}</p>
              <b>Leer más →</b>
            </section>
          </a>
        }
      </div>
    </section>

    <section class="faq section-light">
      <h2>PREGUNTAS FRECUENTES</h2>
      <div>
        <details>
          <summary>¿Cómo puedo registrarme en la plataforma?</summary>
          <p>Desde el icono de usuario o el botón Regístrate.</p>
        </details>
        <details>
          <summary>¿Cómo funcionan las transmisiones en vivo?</summary>
          <p>Las transmisiones se abren en una vista principal con reproductor y contenidos relacionados.</p>
        </details>
        <details>
          <summary>¿Cómo pertenezco a Campeón en Ascenso?</summary>
          <p>Debes crear una cuenta y completar el pago de la membresía Campeón en Ascenso.</p>
        </details>
        <details>
          <summary>¿Dónde puedo comprar las entradas?</summary>
          <p>Desde la sección Eventos o el botón del próximo evento.</p>
        </details>
      </div>
    </section>

    @if (ticket) {
      <div class="modal-bg" (click)="closeTicket()">
        <div class="modal" (click)="$event.stopPropagation()">
          @if(!ticketSuccess){
            <span class="material-icons big">confirmation_number</span>
            <h2>Compra de entrada</h2>
            <p>{{featuredEvent.title}} · {{featuredEvent.date}} · {{featuredEvent.time}}</p>
            <div class="ticket-total"><span>Total</span><strong>Bs {{featuredEvent.price}}</strong></div>
            <button class="primary" (click)="buy()">CONFIRMAR COMPRA</button>
            <button class="linkbtn" (click)="closeTicket()">Cerrar</button>
          } @else {
            <span class="material-icons big success-icon">verified</span>
            <span class="purchase-status">COMPRA CONFIRMADA</span>
            <h2>Tu entrada está lista</h2>
            <p>La entrada fue registrada correctamente en tu compra.</p>
            <button class="primary" (click)="closeTicket()">CONTINUAR</button>
          }
        </div>
      </div>
    }
  `
})
export class InicioComponent {
  a = ASSETS;
  ticket = false;
  ticketSuccess = false;
  featuredVideos = VIDEOS.slice(0, 3);
  featuredBlogs = BLOGS.slice(0, 3);
  get featuredEvent(){ return EVENTS.find(x=>x.featured) || EVENTS[0]; }

  constructor(
    private r: Router,
    public s: SessionService
  ) {}

  goRegister(): void {
    this.r.navigate(['/sesion'], { queryParams: { mode: 'register' } });
  }

  goSubscribe(): void {
    this.r.navigate([this.s.isSubscriber ? '/cuenta' : '/suscripcion']);
  }

  buy(): void {
    this.s.purchaseTicket(this.featuredEvent.price,'Entrada - '+this.featuredEvent.title);
    this.ticketSuccess = true;
  }

  closeTicket():void {
    this.ticket=false;
    this.ticketSuccess=false;
  }
}