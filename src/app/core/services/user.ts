import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserData } from '../models/classes/user';
import { environment } from '../../../environments/environment.development';
import {globalConstants} from '../../core/constant/constant';


@Injectable({
  providedIn: 'root',
})
export class User {
  http = inject(HttpClient);
  url = environment.api_url;

  login(obj: UserData) {
    this.http.post( this.url + globalConstants.API_Endpoints.Login, obj);
  }

  getUserById(id:number){
    this.http.get(`${this.url}/${globalConstants.API_Endpoints.GET_USER_BY_id}${id}`);
  }

}
