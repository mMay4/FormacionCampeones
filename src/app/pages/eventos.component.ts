import { Component } from '@angular/core';
import { ASSETS } from '../shared/assets';
import { SessionService } from '../shared/session.service';

@Component({
  selector: 'app-eventos',
  standalone: true,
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
      <article class="event-feature">
        <div class="event-feature-image" [style.background-image]="'url(' + a.eventoDisciplina + ')'">
          <div class="event-gradient"></div>
          <div class="event-feature-copy">
            <small>Conferencia Magistral</small>
            <h1>El Poder de<br>la Disciplina</h1>
            <p>Descubre cómo la disciplina se convierte en el puente entre tus metas y tus logros.</p>
            <p>En esta conferencia exploraremos las herramientas prácticas y la mentalidad necesaria para mantener el enfoque.</p>
          </div>
        </div>
        <div class="event-meta">
          <span><b>Fecha:</b> Sábado 15 de Julio</span>
          <span><b>Horario:</b> 16:00 - 18:00</span>
          <span><b>Lugar:</b> Salón Principal</span>
        </div>
        <button class="primary" (click)="ticket = true">Comprar Ticket</button>
      </article>

      <h2 class="past-title">Conferencias Pasadas →</h2>
      <div class="past-events">
        @for (x of past; track x.t) {
          <article>
            <img [src]="x.i">
            <h3>{{ x.t }}</h3>
            <strong>{{ x.d }}</strong>
            <p>Domina el arte de comunicar con impacto. Aprende a expresar tus ideas con seguridad, vencer el miedo...</p>
          </article>
        }
      </div>
    </section>

    @if (ticket) {
      <div class="modal-bg" (click)="closeTicket()">
        <div class="modal" (click)="$event.stopPropagation()">
          @if(!ticketSuccess){
            <span class="material-icons big">confirmation_number</span>
            <h2>Compra de ticket</h2>
            <p>El Poder de la Disciplina · Sábado 15 de Julio · Salón Principal</p>
            <div class="ticket-total"><span>Total</span><strong>Bs 80</strong></div>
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
  past = [
    { i: ASSETS.eventoOratoria, t: 'El Arte de la Oratoria y el Liderazgo', d: 'Miércoles 7 de Junio' },
    { i: ASSETS.eventoEmprendimiento, t: 'Emprendimiento - De la Idea a la Acción', d: 'Viernes 7 de Abril' },
    { i: ASSETS.eventoInteligencia, t: 'Inteligencia Emocional en el Mundo Laboral', d: 'Jueves 3 de Febrero' }
  ];

  constructor(private s: SessionService) {}

  buy(): void {
    this.s.purchaseTicket();
    this.ticketSuccess = true;
  }

  closeTicket():void {
    this.ticket=false;
    this.ticketSuccess=false;
  }
}