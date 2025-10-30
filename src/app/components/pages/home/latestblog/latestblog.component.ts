import { Component, OnInit } from '@angular/core';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ArticlesService } from 'src/app/services/articles.service';
import { ArticleDTO } from 'src/app/services/dto/article.dto';

@Component({
  selector: 'app-latestblog',
  templateUrl: './latestblog.component.html',
  styleUrls: ['./latestblog.component.css']
})
export class LatestblogComponent implements OnInit {

  public articles: ArticleDTO[];

  constructor(
    private articlesService: ArticlesService,
    public endpointsService: ApiEndpointsService
    ) {}

  ngOnInit(): void {
    this.refreshArticles();
  }

  private refreshArticles() {
    this.articles = [];
    this.articlesService.getArticles({
      limit: 3
    })
    .then((data) => {
      this.articles = data;
    });
  }

}
