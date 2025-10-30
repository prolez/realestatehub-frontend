import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ApiEndpointsService } from './api-endpoints.service';
import { ContactDTO } from './dto/contact.dto';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  constructor(
    private http: HttpClient,
    private endpointsService: ApiEndpointsService
  ) {}

  /**
   * Récupération de la liste des partenaires.
   */
  postContact(emailParams: ContactDTO) {
    return this.http
      .post(this.endpointsService.createUrlContactsEndpoint(), emailParams)
      .pipe(
        map(
          (response) => {
            if (response) {
              return response;
            }
          },
          (error) => {
            return error;
          }
        )
      );
  }
}
