import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserData } from '../models/classes/user';
import { environment } from '../../../environments/environment.development';
import {globalConstants} from '../../core/constant/constant';
import { Observable } from 'rxjs';
import { IloginResp } from '../models/interfaces/apiModel';


@Injectable({
  providedIn: 'root',
})
export class User {
  http = inject(HttpClient);
  url = environment.api_url;

  login(obj: UserData): Observable<IloginResp> {
    return this.http.post<IloginResp>(this.url + globalConstants.API_Endpoints.Login, obj);
  }

  getUserById(id:number){
    this.http.get(`${this.url}/${globalConstants.API_Endpoints.GET_USER_BY_id}${id}`);
  }

}
