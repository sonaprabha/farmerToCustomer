import { CanActivateFn } from '@angular/router';
import { globalConstants } from '../constant/constant';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
 const router = inject(Router);
  const isLocalDataPresent = localStorage.getItem(globalConstants.LOCAL_LOGIN_KEY);
  if(isLocalDataPresent == null){
    router.navigateByUrl('/login');
    return false;
  }

  else return true;
};
