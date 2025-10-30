import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApiEndpointsService } from './api-endpoints.service';
import { DirectusCollection } from './dto/directus.dto';
import { PartnerDTO } from './dto/partner.dto';

@Injectable({
  providedIn: 'root'
})
export class PartnersService {

  constructor(private http: HttpClient, private endpointsService: ApiEndpointsService) { }

  /**
   * Récupération de la liste des partenaires.
   */
  async getPartners(): Promise<PartnerDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<PartnerDTO[]>>(this.endpointsService.createUrlPartnersEndpoint())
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
