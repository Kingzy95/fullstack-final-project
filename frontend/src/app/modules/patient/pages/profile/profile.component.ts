import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../../../core/services/auth.service";

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit{
  nom = '';
  email = '';
  proches = '';
  telephone = '';
  status = false

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.authStatus$.subscribe(isLoggedIn => {
      this.status = isLoggedIn;
      }
    );

    this.authService.user().subscribe((res: any) => {
        this.nom += `${res.Patients[0].firstName} ${res.Patients[0].lastName}`;
        this.email = res.email;
        this.telephone = res.phone;
      },
      err => {
        // gérer l'erreur
      }
    );
  }
}
