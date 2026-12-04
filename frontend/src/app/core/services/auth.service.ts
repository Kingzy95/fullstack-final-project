import {EventEmitter, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {catchError} from "rxjs/operators";
import {Observable, throwError} from "rxjs";
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import {LoginResult} from "../data/models/user.model";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  static authEmitter = new EventEmitter<boolean>();
  private _accessToken: string;
  private authStatus = new BehaviorSubject<boolean>(this.isLoggedIn());
  authStatus$ = this.authStatus.asObservable();

  constructor(private http: HttpClient) {
    this._accessToken = localStorage.getItem('accessToken') || '';
  }

  get accessToken(): string {
    return this._accessToken;
  }

  set accessToken(token: string) {
    this._accessToken = token;
    localStorage.setItem('accessToken', token);
    this.checkAuthStatus();
  }

  private isLoggedIn(): boolean {
    return !!this.accessToken;
  }

  checkAuthStatus() {
    this.authStatus.next(this.isLoggedIn());
  }

  handleError(error: HttpErrorResponse) {
    console.error(error);
    let errorMessage = 'An unknown error occurred!';
    if (error.error.message) {
      errorMessage = error.error.message;
    }
    return throwError(errorMessage);
  }

  register(body: any) {
    return this.http.post(`${environment.API}/register/patient`, body).pipe(
      catchError(this.handleError)
    );
  }

  registerDoctor(body: any) {
    return this.http.post(`${environment.API}/register/doctor`, body).pipe(
      catchError(this.handleError)
    );
  }

  login(body: any): Observable<LoginResult> {
    return this.http.post<LoginResult>(`${environment.API}/login`, body, {withCredentials: true}).pipe(
      tap((res: LoginResult) => {
        this.accessToken = res.token;
      }),
      catchError(this.handleError)
    );
  }

  authenticatorLogin(body: any): Observable<LoginResult> {
    return this.http.post<LoginResult>(`${environment.API}/two-factor`, body, {withCredentials: true}).pipe(
      tap((res: LoginResult) => {
        this.accessToken = res.token;
      }),
      catchError(this.handleError)
    );
  }

  user() {
    return this.http.get(`${environment.API}/user`).pipe(
      catchError(this.handleError)
    );
  }

  refresh() {
    return this.http.post(`${environment.API}/refresh`, {}).pipe(
      catchError(this.handleError)
    );
  }

  logout() {
    return this.http.post(`${environment.API}/logout`, {}, { withCredentials: true }).pipe(
      catchError(this.handleError),
      tap(() => {
        localStorage.removeItem('accessToken');
        //this._accessToken = '';  // réinitialiser la valeur de _accessToken
        this.checkAuthStatus();
      })
    );
  }

  // logout() {
  //   console.log("Déconnexion...");
  //   localStorage.removeItem('accessToken');
  // }


}
