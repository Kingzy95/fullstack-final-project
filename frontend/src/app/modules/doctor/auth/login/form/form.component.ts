import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../../../core/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent{
  @Output() onLogin = new EventEmitter<any>();
  loginForm: FormGroup;
  cls = '';
  message = '';
  isPasswordHidden: boolean = true;

  constructor(private formBuilder: FormBuilder, private authService: AuthService) {
    this.loginForm = this.formBuilder.group({
      email: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  submit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe(
        (res: any) => {
          if (res.role && res.role === 'DOCTOR' || 'CLINIC') {
            this.onLogin.emit(res);
            this.cls = 'success';
            this.message = 'Un code de vérification a été envoyé a votre adresse email';
          } else {
            this.cls = 'danger';
            this.message = 'Seuls les docteurs et les clinics peuvent se connecter ici !';
          }
        }, () => {
          this.cls = 'danger';
          this.message = 'Une erreur s\'est produite !';
        }
      );
    }
  }


  togglePassword() {
    this.isPasswordHidden = !this.isPasswordHidden;
  }

}
