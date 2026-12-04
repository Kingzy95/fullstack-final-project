import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../../../core/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  authenticated = false;
  nom = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.authStatus$.subscribe(authenticated => {
      this.authenticated = authenticated;
      if (authenticated) {
        this.authService.user().subscribe(
          (res: any) => {
            if (res.Patients && res.Patients.length > 0) {
              this.nom = `${res.Patients[0].firstName} ${res.Patients[0].lastName}`;
            } else if(res.Doctors && res.Doctors.length > 0) {
              this.nom = `${res.Doctors[0].firstName} ${res.Doctors[0].lastName}`;
            }
          }, err => {
            localStorage.removeItem('accessToken');
            window.location.href = '/login'
          }
        );
      } else {
        this.nom = 'Unknown';
      }
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      AuthService.authEmitter.emit(false);
      try {
        // Rediriger l'utilisateur vers la page de connexion
        localStorage.removeItem('accessToken');
        window.location.href = '/login'
      } catch (error) {
        console.error('Erreur lors de la redirection', error);
      }
    }, error => {
      console.error('Erreur lors de la déconnexion', error);
    });
  }

  // logout(event: Event) {
  //   event.preventDefault();
  //   this.authService.logout();
  //   window.location.href = '/login'
  // }

}

