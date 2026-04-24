import { Component, inject } from '@angular/core';
import { UserData } from '../../core/models/classes/user';
import { commonImport } from '../../core/constant/commonImport';
import { User } from '../../core/services/user';
import { IloginResp } from '../../core/models/interfaces/apiModel';
import { Router } from '@angular/router';
import { globalConstants } from '../../core/constant/constant';

@Component({
  selector: 'app-login',
  imports: [commonImport.formImport],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: UserData = new UserData();
  private router = inject(Router);
  private userService = inject(User);

onLogin(){
  this.userService.login(this.loginObj).subscribe({
    next:(res:IloginResp)=>{
      localStorage.setItem(globalConstants.LOCAL_LOGIN_KEY,JSON.stringify(res.data));
      this.router.navigateByUrl('/home');
    },
    error:(err)=>{
      alert("Wrong Credentials");
    }
  })
}

}
