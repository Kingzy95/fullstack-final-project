import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../core/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
 export class NavbarComponent implements OnInit {
//   isCollapsed = false;
//   authenticated = false;
//   nom = '';
//
//   constructor(private authService: AuthService, private router: Router) {}
//
   ngOnInit(): void {
//     this.authService.authStatus$.subscribe(authenticated => {
//       this.authenticated = authenticated;
//       if (authenticated) {
//         this.authService.user().subscribe(
//           (res: any) => {
//             this.nom = `${res.prenom} ${res.nom}`;
//           }, err => {
//             localStorage.removeItem('accessToken');
//             window.location.href = '/login'
//           }
//         );
//       } else {
//         this.nom = 'Unknown';
//       }
//     });
  }
//
//   logout() {
//     this.authService.logout().subscribe(() => {
//       AuthService.authEmitter.emit(false);
//       try {
//         // Rediriger l'utilisateur vers la page de connexion
//         localStorage.removeItem('accessToken');
//         window.location.href = '/login'
//       } catch (error) {
//         console.error('Erreur lors de la redirection', error);
//       }
//     }, error => {
//       console.error('Erreur lors de la déconnexion', error);
//     });
//   }
//
 }

