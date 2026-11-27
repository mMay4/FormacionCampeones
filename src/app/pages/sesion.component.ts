import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { SessionService } from '../shared/session.service';

@Component({
  selector: 'app-sesion',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="session-page" [style.background-image]="'url(' + a.sesion + ')'">
      <div class="session-overlay"></div>
      <div class="session-shell">
        @if (mode === 'register') {
          <div class="session-photo">
            <img [src]="a.sesion">
            <div>
              <h2>TU ESPACIO PARA<br>CRECER</h2>
              <p>Motivación, aprendizaje y experiencias que impulsan tus metas.</p>
            </div>
          </div>
          <form class="session-form" (ngSubmit)="register()">
            <h1>CREA TU CUENTA</h1>
            <p>Únete gratis a nuestra comunidad</p>
            <label>Nombre completo</label>
            <input [(ngModel)]="name" name="name" placeholder="Escribe aquí...">
            <label>Correo electrónico</label>
            <input [(ngModel)]="email" name="email" type="email" placeholder="Escribe aquí...">
            <label>Contraseña</label>
            <input [(ngModel)]="password" name="password" type="password" placeholder="Escribe aquí...">
            <label>Confirmar contraseña</label>
            <input [(ngModel)]="confirm" name="confirm" type="password" placeholder="Escribe aquí...">
            @if (msg) {
              <small class="formmsg">{{ msg }}</small>
            }
            <button class="primary full">CONTINUAR</button>
            <button type="button" class="linkbtn" (click)="mode = 'login'">
              ¿Ya tienes una cuenta? Inicia sesión
            </button>
          </form>
        } @else {
          <form class="session-form login-form" (ngSubmit)="login()">
            <h1>BIENVENIDO</h1>
            <p>Ingresa para continuar aprendiendo</p>
            <label>Correo electrónico</label>
            <input [(ngModel)]="email" name="email2" type="email" placeholder="Escribe aquí...">
            <label>Contraseña</label>
            <input [(ngModel)]="password" name="password2" type="password" placeholder="Escribe aquí...">
            @if (msg) {
              <small class="formmsg">{{ msg }}</small>
            }
            <button class="primary full">CONTINUAR</button>
            <button type="button" class="linkbtn" (click)="mode = 'register'">
              ¿No tienes cuenta? Regístrate gratis
            </button>
          </form>
          <div class="session-photo">
            <img [src]="a.sesion">
            <div>
              <h2>TU ESPACIO PARA<br>CRECER</h2>
              <p>Motivación, aprendizaje y experiencias que impulsan tus metas.</p>
            </div>
          </div>
        }
      </div>
    </section>
  `
})
export class SesionComponent implements OnInit {
  a = ASSETS;
  mode: 'register' | 'login' = 'register';
  returnTo = 'cuenta';
  name = '';
  email = '';
  password = '';
  confirm = '';
  msg = '';

  constructor(
    private q: ActivatedRoute,
    private r: Router,
    private s: SessionService
  ) {}

  ngOnInit(): void {
    this.q.queryParamMap.subscribe(p => {
      this.mode = p.get('mode') === 'login' ? 'login' : 'register';
      this.returnTo = p.get('return') || (p.get('plan') === 'ascenso' ? 'suscripcion' : 'cuenta');
    });
  }

  register(): void {
    if (!this.name || !this.email || !this.password) {
      this.msg = 'Completa los campos obligatorios.';
      return;
    }
    if (this.password !== this.confirm) {
      this.msg = 'Las contraseñas no coinciden.';
      return;
    }
    this.s.register(this.name, this.email);
    this.r.navigate(['/' + this.returnTo]);
  }

  login(): void {
    if (!this.email || !this.password) {
      this.msg = 'Ingresa correo y contraseña.';
      return;
    }
    const result=this.s.login(this.email,this.password);
    if(result==='error'){
      this.msg='Correo o contraseña incorrectos.';
      return;
    }
    this.r.navigate([result==='admin' ? '/admin' : '/' + this.returnTo]);
  }
}