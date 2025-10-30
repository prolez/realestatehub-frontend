import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ArticlesService } from 'src/app/services/articles.service';
import { ArticleDTO } from 'src/app/services/dto/article.dto';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent implements OnInit {

  // pagination
  page: number = 1;

  public articles: ArticleDTO[];

  constructor(
    private activatedRoute: ActivatedRoute,
    private articlesService: ArticlesService,
    public endpointsService: ApiEndpointsService
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      window.scroll(0,0);
      this.getArticlesByCategory(params.category);
    });
  }

  private getArticlesByCategory(category: string) {
    this.articlesService.getArticles({category: category})
    .then((data) => {
      this.articles = data;
    });
  }

  changePage(event) {
    this.page = event
    window.scroll(0,0);
  }

}
