import { Component, inject  } from '@angular/core';
import { RouterLink ,Router} from '@angular/router';
import {globalConstants} from '../../core/constant/constant';
import {  UserModel } from '../../core/models/classes/user';
import { parse } from 'path';
 @Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
    private router = inject(Router);
  loggedUserData :UserModel = new UserModel();
  isLoggedIn: boolean = false;
    constructor(){
      const localLoginData = localStorage.getItem(globalConstants.LOCAL_LOGIN_KEY);
      if(localLoginData != null){
        this.isLoggedIn = true;
        this.loggedUserData = JSON.parse(localLoginData);
        console.log(this.loggedUserData);

      }
    }

  login(){
    this.router.navigate(['/login']);
  }

  logout(){
    localStorage.removeItem(globalConstants.LOCAL_LOGIN_KEY);
    this.isLoggedIn = false;
    window.location.reload();
  }
}
