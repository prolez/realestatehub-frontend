import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { DirectusCollection } from './dto/directus.dto';
import { PropertyTypeDTO } from './dto/property-type.dto';

@Injectable({
  providedIn: 'root'
})
export class PropertyTypesService {


  COLLECTION = 'propertytype';
  PROPERTY_TYPE_URL_ENDPOINT = `${environment.directusUrl}/items/${this.COLLECTION}`;

  constructor(private http: HttpClient) { }

  /**
   * Récupération de la liste des types de propriétés disponibles.
   */
  async getPropertyTypes(): Promise<PropertyTypeDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<PropertyTypeDTO[]>>(this.PROPERTY_TYPE_URL_ENDPOINT)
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
