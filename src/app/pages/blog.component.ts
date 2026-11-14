import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ASSETS } from '../shared/assets';
import { BLOGS } from '../shared/content.data';

@Component({
  selector:'app-blog',
  standalone:true,
  imports:[RouterLink],
  template:`
    <section class="hero small" [style.background-image]="'url('+a.hero+')'"><div class="hero-shade"></div><div class="hero-copy"><span>DONDE LOS</span><strong>CAMPEONES</strong><em>SE FORMAN</em></div></section>
    <nav class="tabs"><a routerLink="/contenido">Videos</a><a routerLink="/transmisiones">Transmisiones</a><a class="active" routerLink="/blog">Blog</a></nav>

    <section class="library-heading"><div><span class="eyebrow">BLOG</span><h1>Ideas para convertir reflexión en acción</h1><p>Ahora cada publicación tiene una lectura completa. Presiona “Leer más” para abrir el artículo.</p></div></section>

    <section class="blog-grid">
      @for(x of items;track x.id){
        <article><a class="blog-image-link" [routerLink]="['/blog',x.id]"><img [src]="x.image" [alt]="x.title"></a><h3><a [routerLink]="['/blog',x.id]">{{x.title}} | {{x.reading}}</a></h3><p>{{x.excerpt}}</p><a class="read-more" [routerLink]="['/blog',x.id]">Leer más <span class="material-icons">arrow_forward</span></a></article>
      }
    </section>`
})
export class BlogComponent { a=ASSETS; items=BLOGS; }
