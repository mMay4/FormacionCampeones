import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

@Component({
  selector:'app-sim-player',
  standalone:true,
  template:`
    <section class="sim-player" [class.locked]="locked">
      <img class="sim-poster" [src]="poster" [alt]="title">
      <div class="sim-player-shade"></div>

      @if (locked) {
        <div class="player-lock">
          <span class="material-icons">workspace_premium</span>
          <h3>Contenido exclusivo para Campeones</h3>
          <p>Activa tu membresía para acceder a este contenido y a todas las transmisiones exclusivas.</p>
          <button class="primary" type="button" (click)="subscribe.emit()">SER UN CAMPEÓN</button>
        </div>
      } @else {
        <button class="center-play" type="button" (click)="togglePlay()" [attr.aria-label]="playing ? 'Pausar' : 'Reproducir'">
          <span class="material-icons">{{ playing ? 'pause_circle' : 'play_circle' }}</span>
        </button>

        <div class="player-controls">
          <div class="fake-timeline" (click)="seek($event)">
            <div class="fake-progress" [style.width.%]="progress"></div>
          </div>
          <div class="control-row">
            <div>
              <button type="button" (click)="togglePlay()"><span class="material-icons">{{playing?'pause':'play_arrow'}}</span></button>
              <button type="button" (click)="rewind()"><span class="material-icons">replay_10</span></button>
              <button type="button" (click)="forward()"><span class="material-icons">forward_10</span></button>
              <button type="button" (click)="muted=!muted"><span class="material-icons">{{muted?'volume_off':'volume_up'}}</span></button>
              <span class="time-label">{{ timeLabel }}</span>
            </div>
            <button type="button" (click)="fullscreen()"><span class="material-icons">fullscreen</span></button>
          </div>
        </div>
      }
    </section>
  `
})
export class SimPlayerComponent implements OnDestroy {
  @Input() poster='';
  @Input() title='Contenido';
  @Input() locked=false;
  @Output() subscribe = new EventEmitter<void>();

  playing=false;
  muted=false;
  progress=0;
  private timer?: ReturnType<typeof setInterval>;

  constructor(private host:ElementRef<HTMLElement>){}

  get timeLabel():string {
    const seconds=Math.round(this.progress*18);
    const min=Math.floor(seconds/60);
    const sec=(seconds%60).toString().padStart(2,'0');
    return `${min}:${sec} / 30:00`;
  }

  togglePlay():void {
    this.playing=!this.playing;
    if(this.playing) this.startTimer(); else this.stopTimer();
  }

  rewind():void { this.progress=Math.max(0,this.progress-5.5); }
  forward():void { this.progress=Math.min(100,this.progress+5.5); }

  seek(event:MouseEvent):void {
    const el=event.currentTarget as HTMLElement;
    const rect=el.getBoundingClientRect();
    this.progress=Math.max(0,Math.min(100,((event.clientX-rect.left)/rect.width)*100));
  }

  fullscreen():void {
    const el=this.host.nativeElement.querySelector('.sim-player') as HTMLElement|null;
    if(el?.requestFullscreen) void el.requestFullscreen();
  }

  private startTimer():void {
    this.stopTimer();
    this.timer=setInterval(()=>{
      this.progress=Math.min(100,this.progress+.3);
      if(this.progress>=100){ this.playing=false; this.stopTimer(); }
    },1000);
  }

  private stopTimer():void {
    if(this.timer){ clearInterval(this.timer); this.timer=undefined; }
  }

  ngOnDestroy():void { this.stopTimer(); }
}
