import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { HELPER_CONST } from '../helper/helper-const'
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Auth {

  private token = "token";
  public userSession = {};
  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${HELPER_CONST.ApiUrl}/Users/login`, { email, password })
      .pipe(
        tap(res => {
          if(res.token) this.setToken(res.token)
        })
      );
  }


  isAuthenticated() {
    return this.getToken() !== null;
  }

  getUserRole() {
    return {
      role: "Asministrador"
    }
  }

  private setToken(token: string): void {
    localStorage.setItem(this.token, token);
  } 

  private getToken(): string | null {
    if(typeof window !== 'undefined'){
      return localStorage.getItem(this.token);
    }else {
      return null;
    }
  }

  getUserInfo() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return this.userSession = { name: payload.nameUser, role: payload.role, email: payload.sub };
  }

  logout() {
    localStorage.removeItem('token');
  }

  
}
