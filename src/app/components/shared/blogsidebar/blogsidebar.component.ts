import { Component, OnInit } from '@angular/core';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ArticlesService } from 'src/app/services/articles.service';
import { CategoryDTO } from 'src/app/services/dto/article.dto';

@Component({
  selector: 'app-blogsidebar',
  templateUrl: './blogsidebar.component.html',
  styleUrls: ['./blogsidebar.component.css']
})
export class BlogsidebarComponent implements OnInit {

  categories: CategoryDTO[];

  constructor(
    private articlesService: ArticlesService,
    public endpointsService: ApiEndpointsService
  ) { }

  ngOnInit(): void {
    this.getArticleCategories();
  }

  private getArticleCategories() {
    this.articlesService.getArticleCategories()
    .then((data) => {
      this.categories = data;
    });
  }

}


