import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../../../core/services/auth.service";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{

  message = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.authStatus$.subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this.message = `Hello`;
      } else {
        this.message = `Veuillez-vous connecter`;
      }
    });

    this.authService.user().subscribe(
      (res: any) => {
        this.message += ` ${res.prenom}`;
      },
      err => {
        // gérer l'erreur
      }
    );
  }
}
