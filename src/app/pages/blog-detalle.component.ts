import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BLOGS, BlogItem } from '../shared/content.data';
import { SessionService } from '../shared/session.service';

@Component({
  selector:'app-blog-detalle',
  standalone:true,
  imports:[RouterLink],
  template:`
    @if(article){
      <article class="article-page">
        <a class="back-link" routerLink="/blog"><span class="material-icons">arrow_back</span> Volver al blog</a>

        <header class="article-header">
          <span class="content-chip">CRECIMIENTO PERSONAL</span>
          <h1>{{article.title}}</h1>
          <div class="article-meta">
            <span><span class="material-icons">schedule</span>{{article.reading}}</span>
            <span><span class="material-icons">calendar_today</span>Formación de Campeones</span>
          </div>
        </header>

        <img class="article-cover" [src]="article.image" [alt]="article.title">

        <section class="article-body">
          <p class="lead">{{article.excerpt}}</p>
          @for(paragraph of article.content;track paragraph){<p>{{paragraph}}</p>}
          <blockquote>“El crecimiento comienza cuando una idea se convierte en una decisión y una decisión se transforma en hábito.”</blockquote>
        </section>

        <footer class="article-actions">
          <button class="outline compact" type="button" (click)="save()">
            <span class="material-icons">{{session.isSaved('blog',article.id) ? 'bookmark' : 'bookmark_border'}}</span>
            {{session.isSaved('blog',article.id) ? 'Guardado' : 'Guardar'}}
          </button>
          <button class="outline compact" type="button"><span class="material-icons">share</span> Compartir</button>
        </footer>

        <section class="related-articles">
          <h2>También puede interesarte</h2>
          <div>
            @for(x of related;track x.id){
              <a [routerLink]="['/blog',x.id]">
                <img [src]="x.image" [alt]="x.title">
                <h3>{{x.title}}</h3>
                <span>{{x.reading}}</span>
              </a>
            }
          </div>
        </section>
      </article>
    }
  `
})
export class BlogDetalleComponent implements OnInit {
  article?:BlogItem;
  related:BlogItem[]=[];
  constructor(private route:ActivatedRoute, private router:Router, public session:SessionService){}
  ngOnInit():void{
    this.route.paramMap.subscribe(params=>{
      this.article=BLOGS.find(x=>x.id===params.get('id'))??BLOGS[0];
      this.related=BLOGS.filter(x=>x.id!==this.article?.id).slice(0,3);
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  save():void {
    if(!this.article) return;
    if(!this.session.user){
      this.router.navigate(['/sesion'],{queryParams:{mode:'login',return:'blog/'+this.article.id}});
      return;
    }
    this.session.toggleSaved('blog',this.article.id);
  }
}
