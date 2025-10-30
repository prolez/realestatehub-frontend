import { Injectable } from '@angular/core';
import { UrlBuilder } from './utils/url-builder';
import { QueryStringParameters } from './utils/query-string-parameters';
import { environment } from 'src/environments/environment';
import { OverpassDTO } from './dto/overpass.dto';

@Injectable({
  providedIn: 'root',
})
export class ApiEndpointsService {
  constructor() {}

  public createUrlImage(id: string) {
    return this.createUrl(['assets', id]);
  }

  public createUrlImageThumbnail(id: string, width: number, height: number) {
    return this.createUrl(['assets', id],
    (qs: QueryStringParameters) => {
      qs.push('fit', 'cover');
      qs.push('width', width);
      qs.push('height', height);
      // make request crashes qs.push('quality', '80');
    });
  }

  /** URL_COMMUNES_ENDPOINT = `${environment.directusCustomServicesUrl}/communes?codeRegion=11&fields=nom,code,codesPostaux&limit=5&geometry=centre&nom= */
  public createUrlCommunesEndpoint(nom: string) {
    return this.createUrl(['items', 'locations'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'city');
      qs.push('fields[]', 'city_slug');
      qs.push('fields[]', 'zipcode');
      qs.push('fields[]', 'insee');
      qs.push('limit', 10);
      qs.push('filter', '{"city_slug":{"_starts_with":"' + nom + '"}}');
    });
  }

  /** URL_DEPARTEMENTS_ENDPOINT = `${environment.directusCustomServicesUrl}/departements?codeRegion=11&fields=nom,code&limit=5&nom=`; */
  public createUrlDepartementsEndpoint(nom: string) {
    return this.createUrl(['items', 'departments'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'code');
      qs.push('fields[]', 'name');
      qs.push('fields[]', 'name_slug');
      qs.push('limit', 10);
      qs.push('filter', '{"name_slug":{"_starts_with":"' + nom + '"}}');
    });
  }

  public createUrlDepartementsByCodeEndpoint(nom: string) {
    return this.createUrl(['items', 'departments'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'code');
      qs.push('fields[]', 'name');
      qs.push('fields[]', 'name_slug');
      qs.push('limit', 10);
      qs.push('filter', '{"code":{"_eq":"' + nom + '"}}');
    });
  }

  /** URL_COMMUNES_CP_ENDPOINT = `${environment.directusCustomServicesUrl}/departements/@CP@/communes?fields=nom,code,codesPostaux,departement`; */
  public createUrlCommunesCpEndpoint(code: string) {
    return this.createUrl(['items', 'locations'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'city');
      qs.push('fields[]', 'city_slug');
      qs.push('fields[]', 'zipcode');
      qs.push('fields[]', 'insee');
      qs.push('fields[]', 'department');
      qs.push('limit', 10);
      qs.push('filter', '{"zipcode":{"_starts_with":"' + code + '"}}');
    });
  }

  /** URL_COMMUNE_GEOJSON_ENDPOINT = `${environment.directusCustomServicesUrl}/communes/@INSEE@?fields=nom,code,codesPostaux,centre,contour,format=json,geometry=centre`; */
  public createUrlCommuneGeoJSONEndpoint(insee: string) {
    return this.createUrl(['custom', 'france-geojson', insee, 'communes']);
  }

  /** URL_DEPARTEMENT_GEOJSON_ENDPOINT = `${environment.directusCustomServicesUrl}/france-geojson/@CODE@/departement`; */
  public createUrlDepartementGeoJSONEndpoint(code: string) {
    return this.createUrl(['custom', 'france-geojson', code, 'departement']);
  }

  /** URL_CALCUL_ROUTE_ENDPOINT = `${environment.directusCustomServicesUrl}/routes?lang=fr_FR`; */
  public createUrlCalculRouteEndpoint(providers: string, from: number[], to: number[]) {
    return this.createUrl(['custom', 'routes'],
    (qs: QueryStringParameters) => {
      qs.push('lang', 'fr_FR');
      qs.push('providers', providers);
      qs.push('from', from);
      qs.push('to', to);
    });
  }

  /** URL_SEARCH_ADRESSE_ENDPOINT = `${environment.directusCustomServicesUrl}/search?q=`; */
  public createUrlSearchAdresseEndpoint(q: string) {
    return this.createUrl(['custom', 'search'],
    (qs: QueryStringParameters) => {
      qs.push('q', q);
    });
  }

  /** URL_VILLES_VOISINES_ENDPOINT = `${environment.directusCustomServicesUrl}/villes-voisines?rayon=10&cp=`; */
  public createUrlVillesVoisinesEndpoint(cp: string) {
    return this.createUrl(['custom', 'villes-voisines'],
    (qs: QueryStringParameters) => {
      qs.push('rayon', 10);
      qs.push('cp', cp);
    });
  }

  public createUrlPoiEndpoint(overpassDTO: OverpassDTO, lat: number, lng: number) {
    return this.createUrl(['custom', 'poi'],
    (qs: QueryStringParameters) => {
      qs.push('latitude', lat);
      qs.push('longitude', lng);
      qs.push('tags', '[' + overpassDTO.value + ']');
    });
  }

  public createUrlPartnersEndpoint() {
    return this.createUrl(['items', 'partners'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'name');
      qs.push('fields[]', 'logo.type');
      qs.push('fields[]', 'logo.id');
      qs.push('sort[]', 'id');

    });
  }

  /** PROGRAMS_URL_ENDPOINT = `${environment.directusUrl}/items/programs?fields=*.*,images.directus_files_id.data`; */
  public createUrlProgramsEndpoint(params?: string[], sort?: string, limit?: number) {
    // Manage filters
    let filter = '';
    if (params) {
      filter = '{"_and":[';
      params.forEach((param, index) => {
        filter += param + (index < params.length - 1 ? ',' : '');
      });
      filter += ']}';
    }
    return this.createUrl(['items', 'programs'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'id');
      qs.push('fields[]', 'title');
      qs.push('fields[]', 'title_slug');
      qs.push('fields[]', 'coordinates');
      qs.push('fields[]', 'images.directus_files_id');
      qs.push('fields[]', 'location.city');
      qs.push('fields[]', 'location.city_slug');
      qs.push('fields[]', 'location.zipcode');
      qs.push('fields[]', 'location.department.*');
      qs.push('fields[]', 'pricefrom');
      qs.push('fields[]', 'properties');
      qs.push('fields[]', 'delivery_trimester');
      qs.push('fields[]', 'delivery_year');
      if (limit) qs.push('limit', limit);
      if (filter) qs.push('filter', filter);
      if (sort) qs.push('sort', sort);
    });
  }

  /** PROGRAMS_URL_ENDPOINT = `${environment.directusUrl}/items/programs?fields=*.*,images.directus_files_id.data`; */
  public createUrlProgramEndpoint(programId: number) {
    return this.createUrl(['items', 'programs', programId],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'id');
      qs.push('fields[]', 'title');
      qs.push('fields[]', 'title_slug');
      qs.push('fields[]', 'description');
      qs.push('fields[]', 'coordinates');
      qs.push('fields[]', 'taxations.taxations_id.name');
      qs.push('fields[]', 'images.directus_files_id');
      qs.push('fields[]', 'location.city');
      qs.push('fields[]', 'location.city_slug');
      qs.push('fields[]', 'location.zipcode');
      qs.push('fields[]', 'location.department.*');
      qs.push('fields[]', 'location.insee');
      qs.push('fields[]', 'pricefrom');
      qs.push('fields[]', 'properties.*');
      qs.push('fields[]', 'delivery_trimester');
      qs.push('fields[]', 'delivery_year');
    });
  }

  public createUrlLocationsEndpoint() {
    return this.createUrl(['items', 'locations'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', '*');
      qs.push('filter', '{"_and":[{"programs":{"id":{"_neq":null}}},{"programs":{"status":{"_eq":"published"}}}]}');
    });
  }

  public createUrlCommuneInseeEndpoint(zipcode: string, city: string) {
    let filter = '{"_and":[';
    filter += '{"zipcode":{"_eq":"' + zipcode + '"}},';
    filter += '{"city_slug":{"_eq":"' + city + '"}}';
    filter += ']}';
    return this.createUrl(['items', 'locations'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'city');
      qs.push('fields[]', 'insee');
      qs.push('filter', filter);
    });
  }

  public createUrlArticlesEndpoint(params?: string[], limit?: number) {
    // Manage filters
    let filter = '';
    if (params) {
      filter = '{"_and":[';
      params.forEach((param, index) => {
        filter += param + (index < params.length - 1 ? ',' : '');
      });
      filter += ']}';
    }
    return this.createUrl(['items', 'articles'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'id');
      qs.push('fields[]', 'title');
      qs.push('fields[]', 'title_slug');
      qs.push('fields[]', 'category');
      qs.push('fields[]', 'image');
      qs.push('fields[]', 'preview');
      if (filter) qs.push('filter', filter);
      if (limit) qs.push('limit', limit);
      qs.push('sort', '-date_created');
    });
  }

  public createUrlArticleEndpoint(articleId: number) {
    return this.createUrl(['items', 'articles', articleId],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'title');
      qs.push('fields[]', 'title_slug');
      qs.push('fields[]', 'category');
      qs.push('fields[]', 'image');
      qs.push('fields[]', 'body');
    });
  }

  public createUrlArticleCategoriesEndpoint() {
    return this.createUrl(['items', 'articles_categories'],
    (qs: QueryStringParameters) => {
      qs.push('fields[]', 'name');
      qs.push('fields[]', 'name_slug');
      qs.push('fields[]', 'articles');
      qs.push('sort', 'name');
    });
  }

  public createUrlContactsEndpoint() {
    return this.createUrl(['items', 'contacts']);
  }

  private createUrl(
    pathVariables: any[] = [],
    queryStringHandler?: (queryStringParameters: QueryStringParameters) => void
  ): string {
    let encodedPathVariablesUrl: string = '';

    for (const pathVariable of pathVariables) {
      if (pathVariable !== null) {
        encodedPathVariablesUrl += `/${encodeURIComponent(pathVariable.toString())}`;
      }
    }

    const urlBuilder: UrlBuilder = new UrlBuilder(
      environment.directusUrl,
      `${encodedPathVariablesUrl}`
    );

    if (queryStringHandler) {
      queryStringHandler(urlBuilder.queryString);
    }

    return urlBuilder.toString();
  }
}
