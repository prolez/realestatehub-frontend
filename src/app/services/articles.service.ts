import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApiEndpointsService } from './api-endpoints.service';
import { ArticleDTO, CategoryDTO } from './dto/article.dto';
import { DirectusCollection } from './dto/directus.dto';
import { ArticleSearchParams } from './dto/search-params';

@Injectable({
  providedIn: 'root'
})
export class ArticlesService {

  constructor(private http: HttpClient, private endpointsService: ApiEndpointsService) { }

  /**
   * Récupération de la liste des articles publiés.
   *
   * # Sorts by date de création
   */
  async getArticles(params: ArticleSearchParams): Promise<ArticleDTO[]> {
    return new Promise(async (resolve, reject) => {
      const filter: string[] = [];
      filter.push('{"status":{"_eq":"published"}}');
      if (params.category) {
        filter.push('{"category":{"name_slug":{"_eq":"' + params.category + '"}}}');
      }
      if (params.inIds) {
        filter.push('{"id":{"_in":[' + params.inIds + ']}}');
      }
      try {
        const result = await this.http.get<DirectusCollection<ArticleDTO[]>>
          (this.endpointsService.createUrlArticlesEndpoint(filter, params.limit))
          .pipe(
            map(response => response.data)
          ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  async getArticle(id: number): Promise<ArticleDTO> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<ArticleDTO>>
          (this.endpointsService.createUrlArticleEndpoint(id))
          .pipe(
            map(response => response.data)
          ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  async getArticleCategories(): Promise<CategoryDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<CategoryDTO[]>>
          (this.endpointsService.createUrlArticleCategoriesEndpoint())
          .pipe(
            map(response => response.data)
          ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }
}
