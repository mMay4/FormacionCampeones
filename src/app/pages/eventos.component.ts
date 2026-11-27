import { Component } from '@angular/core';
import { ASSETS } from '../shared/assets';
import { EVENTS } from '../shared/content.data';
import { SessionService } from '../shared/session.service';

@Component({
  selector: 'app-eventos',
  standalone: true,
  styleUrls: ['./eventos.component.css'],
  template: `
    <section class="hero small" [style.background-image]="'url(' + a.hero + ')'">
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <span>DONDE LOS</span>
        <strong>CAMPEONES</strong>
        <em>SE FORMAN</em>
      </div>
    </section>

    <section class="events-page">
      @if(featured){
        <article class="event-feature">
          <div class="event-feature-image" [style.background-image]="'url(' + featured.image + ')'">
            <div class="event-gradient"></div>
            <div class="event-feature-copy">
              <small>Conferencia Magistral</small>
              <h1>{{featured.title}}</h1>
              <p>{{featured.description}}</p>
            </div>
          </div>
          <div class="event-meta">
            <span><b>Fecha:</b> {{featured.date}}</span>
            <span><b>Horario:</b> {{featured.time}}</span>
            <span><b>Lugar:</b> {{featured.place}}</span>
          </div>
          <button class="primary" (click)="ticket = true">Comprar Ticket</button>
        </article>
      }

      <h2 class="past-title">Conferencias Pasadas →</h2>
      <div class="past-events">
        @for (x of past; track x.id) {
          <article>
            <img [src]="x.image">
            <h3>{{x.title}}</h3>
            <strong>{{x.date}}</strong>
            <p>{{x.description}}</p>
          </article>
        }
      </div>
    </section>

    @if (ticket && featured) {
      <div class="modal-bg" (click)="closeTicket()">
        <div class="modal" (click)="$event.stopPropagation()">
          @if(!ticketSuccess){
            <span class="material-icons big">confirmation_number</span>
            <h2>Compra de ticket</h2>
            <p>{{featured.title}} · {{featured.date}} · {{featured.place}}</p>
            <div class="ticket-total"><span>Total</span><strong>Bs {{featured.price}}</strong></div>
            <button class="primary" (click)="buy()">CONFIRMAR COMPRA</button>
            <button class="linkbtn" (click)="closeTicket()">Cerrar</button>
          } @else {
            <span class="material-icons big success-icon">verified</span>
            <span class="purchase-status">COMPRA CONFIRMADA</span>
            <h2>Tu entrada está lista</h2>
            <p>La compra fue registrada correctamente.</p>
            <button class="primary" (click)="closeTicket()">CONTINUAR</button>
          }
        </div>
      </div>
    }
  `
})
export class EventosComponent {
  a = ASSETS;
  ticket = false;
  ticketSuccess = false;
  events=EVENTS;
  get featured(){ return this.events.find(x=>x.featured) || this.events[0]; }
  get past(){ return this.events.filter(x=>x.id!==this.featured?.id); }

  constructor(private s: SessionService) {}

  buy(): void {
    this.s.purchaseTicket(this.featured?.price||80,'Entrada - '+(this.featured?.title||'Evento'));
    this.ticketSuccess = true;
  }

  closeTicket():void {
    this.ticket=false;
    this.ticketSuccess=false;
  }
}
