import { Component } from '@angular/core';
import { UserData } from '../../core/models/classes/user';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj : UserData ={
    userName : '',
    password : ''
  }
}
