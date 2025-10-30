import { Component, AfterContentInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticlesService } from 'src/app/services/articles.service';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ArticleDTO } from 'src/app/services/dto/article.dto';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent {

  constructor(
    private router: Router,
    private titleService: Title,
    private activatedRoute: ActivatedRoute,
    private articlesService: ArticlesService,
    public endpointsService: ApiEndpointsService
  ) { }

  public item: ArticleDTO;

  public prevItem: ArticleDTO;

  public nextItem: ArticleDTO;

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      window.scroll(0,0);
      this.getArticle(params.titleslug, params.id);
    });
  }

  private getArticle(titleslug, id) {
    this.articlesService.getArticle(id)
    .then((data) => {
      this.item = data;
      if (this.item.title_slug !== titleslug) {
        this.router.navigate(['/notfound']);
      }
      // Modification du document title
      this.titleService.setTitle(this.item.title + ' | Guides et conseils immobiliers | votre_compagnie');
      // Récupération des articles connexes
      this.getRelatedArticles([+id - 1, +id + 1])
    });
  }

  private getRelatedArticles(ids) {
    this.articlesService.getArticles({
      inIds: ids
    })
    .then((data) => {
      this.prevItem = data.find(article => +article.id === ids[0]);
      this.nextItem = data.find(article => +article.id === ids[1])
    });
  }

}
