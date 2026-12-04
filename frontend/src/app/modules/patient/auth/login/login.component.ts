import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import {AuthService} from "../../../../core/services/auth.service";
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginData = {
    id: 0
  };

  constructor(private router: Router) {}

  ngOnInit() {}

  onLogin(data: any) {
    this.loginData = data;
  }

  onAuthSuccess() {
    this.router.navigate(['/account/documents']);
  }
}
