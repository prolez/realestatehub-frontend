import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApiEndpointsService } from './api-endpoints.service';
import { DirectusCollection } from './dto/directus.dto';
import { LocationDTO } from './dto/location.dto';
import { ProgramDTO } from './dto/program.dto';
import { SearchParams } from './dto/search-params';

@Injectable({
  providedIn: 'root'
})
export class PropertiesService {

  constructor(private http: HttpClient, private endpointsService: ApiEndpointsService) { }

  // PROPERTIES_URL_ENDPOINT = `${environment.directusUrl}/items/properties`;
  // /**
  //  * Récupération de la liste des propriétés disponibles dans l'ancien.
  //  */
  // async getOldProperties(propertytype?: string, typology?: string, zipcode?: string): Promise<PropertyDTO[]> {
  //   return new Promise(async (resolve, reject) => {
  //     let url = this.PROPERTIES_URL_ENDPOINT + '?status=published&filter[program][null]&fields=*,images.directus_files_id.data';
  //     if (propertytype) {
  //       url += '&filter[propertytype]=' + propertytype;
  //     }
  //     if (typology) {
  //       url += '&filter[typology]=' + typology;
  //     }
  //     if (zipcode) {
  //       url += '&filter[zipcode][rlike]=' + zipcode + '%';
  //     }
  //     try {
  //       const result = await this.http.get<DirectusCollection<PropertyDTO[]>>(url)
  //         .pipe(
  //           map(response => response.data)
  //         ).toPromise();
  //       resolve(result);
  //     } catch (error) {
  //       reject(error);
  //     }
  //   });

  // }

  /**
   * Récupération de la liste des programmes liées à la recherche.
   *
   * # Sorts by name ASC, followed by age DESC
   * ?&sort=name,-age
   */
  async getPrograms(params: SearchParams): Promise<ProgramDTO[]> {
    return new Promise(async (resolve, reject) => {
      const filter: string[] = [];
      filter.push('{"status":{"_eq":"published"}}');
      if (params.insees && params.insees.length > 0) {
        let filter_insees = '{"_or":[';
        params.insees.forEach((param, index) => {
          filter_insees += '{"location":{"insee":{"_starts_with":"' + param + '"}}}' + (index < params.insees.length - 1 ? ',' : '');
        });
        filter_insees += ']}';
        filter.push(filter_insees);
      }
      if (params.zipcodes_in) {
        filter.push('{"location":{"zipcode":{"_in":"' + params.zipcodes_in + '"}}}');
      }
      if (params.delivery) {
        filter.push('{"delivery_year":{"_eq":"' + params.delivery + '"}}');
      }
      if (params.price) {
        filter.push('{"pricefrom":{"_lte":"' + params.price + '"}}');
      }
      if (params.typology) {
        filter.push('{"properties":{"typology":{"_gte":"' + params.typology + '"}}}');
      }
      if (params.ninIds) {
        filter.push('{"id":{"_nin":"' + params.ninIds + '"}}');
      }
      if (params.inIds) {
        filter.push('{"id":{"_in":[' + params.inIds + ']}}');
      }
      let sortQuery = '';
      if (params.sort) {
        switch(params.sort) {
          case "price-asc":
            sortQuery = "pricefrom";
          break;
          case "price-desc":
            sortQuery = "-pricefrom";
          break;
          case "delivery-asc":
            sortQuery = "delivery_year,delivery_trimester";
          break;
          case "delivery-desc":
            sortQuery = "-delivery_year,-delivery_trimester";
          break;
          case "publication-desc":
            sortQuery = "-date_created";
          break;
        }
      }
      try {
        const result = await this.http.get<DirectusCollection<ProgramDTO[]>>
          (this.endpointsService.createUrlProgramsEndpoint(filter, sortQuery, params.limit))
          .pipe(
            map(response => response.data)
          ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération d'un programme en détail.
   */
  async getProgram(programId: number): Promise<ProgramDTO> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<ProgramDTO>>(this.endpointsService.createUrlProgramEndpoint(programId))
          .pipe(
            map(response => response.data)
          ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération des locations.
   */
  async getLocations(): Promise<LocationDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<LocationDTO[]>>(this.endpointsService.createUrlLocationsEndpoint())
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
