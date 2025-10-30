import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AddJwtInterceptor implements HttpInterceptor {

  constructor() { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const jsonReq: HttpRequest<any> = request.clone({
      setHeaders: {
        Authorization: `Bearer Ja6PpFVZMejdjuX0COIthXOR`
      }
    });

    return next.handle(jsonReq);
  }
}
