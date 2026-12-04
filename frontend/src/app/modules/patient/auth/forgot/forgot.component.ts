import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {AuthService} from "../../../../core/services/auth.service";
import {Router} from "@angular/router";
import {ForgotService} from "../../../../core/services/forgot.service";

@Component({
  selector: 'app-forgot',
  templateUrl: './forgot.component.html',
  styleUrls: ['./forgot.component.css']
})
export class ForgotComponent implements OnInit{
  form!: FormGroup;
  cls = '';
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private forgotService: ForgotService,
  ) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      email: '',
    })
  }

  submit() {
    this.forgotService.forgot(this.form.getRawValue()).subscribe(
      () => {
        this.cls = 'success';
        this.message = 'Email was sent!';
      }, () => {
        this.cls = 'danger';
        this.message = 'Error occurred!';
      }
    );
  }
}
