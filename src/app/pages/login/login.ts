import { Component, inject } from '@angular/core';
import { UserData } from '../../core/models/classes/user';
import { commonImport } from '../../core/constant/commonImport';
import { User } from '../../core/services/user';
import { IloginResp } from '../../core/models/interfaces/apiModel';

@Component({
  selector: 'app-login',
  imports: [commonImport.formImport],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: UserData = new UserData();

  private userService = inject(User);

onLogin(){
  this.userService.login(this.loginObj).subscribe({
    next:(res:IloginResp)=>{

    },
    error:(err)=>{

    }
  })
}

}
