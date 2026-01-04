import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class PassportService {

  constructor(private httpClient: HttpClient) { }

  logout() {
      return this.httpClient.post('/user/logout', {});
  }
}
