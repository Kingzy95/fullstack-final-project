import {Component, OnInit} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
  UntypedFormBuilder,
  UntypedFormGroup,
  UntypedFormControl
} from "@angular/forms";
import {Router} from "@angular/router";
import {AuthService} from "../../../../core/services/auth.service";
import { MatSnackBar } from '@angular/material/snack-bar';
import {NzFormTooltipIcon} from "ng-zorro-antd/form";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  isPasswordHidden: boolean = true;
  registerForm = new FormGroup({
    'user': new FormGroup({
      'email': new FormControl(null, [Validators.required, Validators.email]),
      'password': new FormControl(null, Validators.required),
      'password_confirm': new FormControl(null, Validators.required),
      'phone': new FormControl(null, Validators.required),
      'adresseId': new FormGroup({
        'ville': new FormControl(null, Validators.required),
        'pays': new FormControl(null, Validators.required),
      })
    }),
    'firstName': new FormControl(null, Validators.required),
    'lastName': new FormControl(null, Validators.required),
  });

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private fb: UntypedFormBuilder
  ) {}

  onSubmit() {
    if (!this.registerForm.valid) {
      return;
    }

    this.authService.register(this.registerForm.value).subscribe(
      resData => {
        console.log(resData);
        // Navigate to '/login'
        this.router.navigate(['/login']);
      },
      errorMessage => {
        console.error(errorMessage);
        // Show error message using MatSnackBar
        this.snackBar.open(errorMessage, 'Close', {
          duration: 5000, // Duration of the message in milliseconds
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
      }
    );
    this.registerForm.reset();
  }

  togglePassword() {
    this.isPasswordHidden = !this.isPasswordHidden;
  }

}
