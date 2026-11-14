import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SessionService } from '../shared/session.service';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="subscription-page section-light">
      <div class="subscription-intro">
        <span class="eyebrow">FORMACIÓN DE CAMPEONES</span>
        <h1>Da el siguiente paso como<br><strong>Campeón en Ascenso</strong></h1>
        <p>Accede a videos y transmisiones exclusivas, comunidad privada y beneficios especiales dentro de la plataforma.</p>
      </div>

      @if (!session.user) {
        <div class="payment-card login-required">
          <span class="material-icons huge">account_circle</span>
          <h2>Primero crea o inicia tu cuenta</h2>
          <p>Tu membresía quedará vinculada a tu cuenta personal.</p>
          <a class="primary" routerLink="/sesion" [queryParams]="{ mode: 'register', return: 'suscripcion' }">CREAR CUENTA</a>
        </div>
      } @else if (session.isSubscriber || success) {
        <div class="payment-card success-payment">
          <span class="material-icons huge green-icon">verified</span>
          <span class="purchase-status">COMPRA CONFIRMADA</span>
          <h2>¡Ya eres Campeón en Ascenso!</h2>
          <p>Tu membresía está activa. Todo el contenido exclusivo ha sido desbloqueado en tu cuenta.</p>
          <div class="receipt">
            <span>Plan</span><b>Campeón en Ascenso</b>
            <span>Monto</span><b>Bs 49</b>
            <span>Método</span><b>{{ method }}</b>
          </div>
          <div class="success-actions">
            <button class="primary" type="button" (click)="goContent()">VER CONTENIDO</button>
            <button class="outline" type="button" (click)="goCommunity()">IR A LA COMUNIDAD</button>
          </div>
        </div>
      } @else {
        <div class="subscription-grid">
          <article class="plan-detail">
            <span class="material-icons crown">workspace_premium</span>
            <h2>Campeón en Ascenso</h2>
            <div class="price"><strong>Bs 49</strong><span>/ mes</span></div>
            <ul>
              <li><span class="material-icons">check_circle</span> Videos exclusivos</li>
              <li><span class="material-icons">check_circle</span> Transmisiones exclusivas</li>
              <li><span class="material-icons">check_circle</span> Acceso al grupo de comunidad</li>
              <li><span class="material-icons">check_circle</span> Beneficios en eventos</li>
              <li><span class="material-icons">check_circle</span> Contenido guardado en tu cuenta</li>
            </ul>
          </article>

          <form class="payment-card" (ngSubmit)="pay()">
            <div class="secure-payment-head">
              <div>
                <span class="eyebrow">PAGO SEGURO</span>
                <h2>Pago de suscripción</h2>
              </div>
              <span class="material-icons secure-icon">lock</span>
            </div>

            <div class="payment-methods">
              <button type="button" [class.active]="method === 'Tarjeta'" (click)="method = 'Tarjeta'">
                <span class="material-icons">credit_card</span> Tarjeta
              </button>
              <button type="button" [class.active]="method === 'QR'" (click)="method = 'QR'">
                <span class="material-icons">qr_code_2</span> QR
              </button>
            </div>

            @if (method === 'Tarjeta') {
              <label>Nombre en la tarjeta</label>
              <input [(ngModel)]="cardName" name="cardName" placeholder="Nombre completo">

              <label>Número de tarjeta</label>
              <input [(ngModel)]="cardNumber" name="cardNumber" placeholder="0000 0000 0000 0000" maxlength="19">

              <div class="payment-row">
                <div>
                  <label>Vencimiento</label>
                  <input [(ngModel)]="expiry" name="expiry" placeholder="MM/AA">
                </div>
                <div>
                  <label>CVV</label>
                  <input [(ngModel)]="cvv" name="cvv" placeholder="000" maxlength="3">
                </div>
              </div>
            } @else {
              <div class="fake-qr">
                <span class="material-icons">qr_code_2</span>
                <strong>ESCANEA EL CÓDIGO QR</strong>
                <small>Realiza el pago y luego confirma para activar tu membresía.</small>
              </div>
            }

            @if (message) {<p class="formmsg">{{ message }}</p>}

            <div class="payment-total"><span>Total</span><strong>Bs 49</strong></div>
            <button class="primary full" type="submit">PAGAR BS 49</button>
            <small class="secure-copy"><span class="material-icons">verified_user</span> Tus datos se procesan de forma segura.</small>
          </form>
        </div>
      }
    </section>
  `
})
export class SuscripcionComponent implements OnInit {
  method: 'Tarjeta' | 'QR' = 'Tarjeta';
  cardName = '';
  cardNumber = '';
  expiry = '';
  cvv = '';
  message = '';
  success = false;
  returnTo='contenido';

  constructor(public session: SessionService, private router: Router, private route:ActivatedRoute) {}

  ngOnInit():void {
    this.returnTo=this.route.snapshot.queryParamMap.get('return') || 'contenido';
  }

  pay(): void {
    if (this.method === 'Tarjeta' && (!this.cardName.trim() || !this.cardNumber.trim() || !this.expiry.trim() || !this.cvv.trim())) {
      this.message = 'Completa los datos de pago para continuar.';
      return;
    }
    this.session.subscribe(this.method, 49);
    this.success = true;
    this.message = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goCommunity(): void { this.router.navigate(['/comunidad']); }
  goContent():void {
    const url=this.returnTo.startsWith('/') ? this.returnTo : '/'+this.returnTo;
    this.router.navigateByUrl(url);
  }
}
