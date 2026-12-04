import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {AuthService} from "../../../../../core/services/auth.service";
import { Router } from '@angular/router';

@Component({
  selector: 'app-authenticator',
  templateUrl: './authenticator.component.html',
  styleUrls: ['./authenticator.component.css'],
})
export class AuthenticatorComponent implements OnInit {
  @Input() loginData = {
    id: 0,
  };
  @Output() authSuccess = new EventEmitter<void>();

  form!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      token: '',
    });
  }

  submit() {
    const formData = this.form.getRawValue();
    const data = this.loginData;

    this.authService.authenticatorLogin({ ...data, ...formData }).subscribe(
      (res: any) => {
        // Émettre l'événement authSuccess
        this.authSuccess.emit();
      }
    );
  }
}
