import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ArticlesService } from 'src/app/services/articles.service';
import { Breadcrumb } from '../../shared/breadcrumb/breadcrumb.model';

@Component({
  selector: 'app-bloglist',
  templateUrl: './bloglist.component.html',
  styleUrls: ['./bloglist.component.css'],
})
export class BloglistComponent implements OnInit {
  breadcrumb: Breadcrumb[];

  constructor(
    private activatedRoute: ActivatedRoute,
    private titleService: Title,
    private articlesService: ArticlesService
  ) {}

  ngOnInit(): void {
    // Modification du document title
    this.titleService.setTitle('Guides et conseils immobiliers | votre_compagnie');
    this.activatedRoute.params.subscribe((params) => {
      this.getArticleCategory(params.category);
    });
  }

  private getArticleCategory(category: string) {
    this.articlesService.getArticleCategories().then((data) => {
      const finded = data.find(el => el.name_slug === category);
      if (finded) {
        // Modification du document title
        this.titleService.setTitle(finded.name + ' - Guides et conseils immobiliers' + ' | votre_compagnie');
        this.breadcrumb = [{
          label: finded.name,
          url: '',
        }];
      }
    });
  }
}
