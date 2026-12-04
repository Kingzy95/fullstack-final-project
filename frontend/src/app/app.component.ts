import {Component, OnInit} from '@angular/core';
import {AuthService} from "./core/services/auth.service";
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'frontend';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.authService.accessToken = token;
      AuthService.authEmitter.emit(true);
    }

    initFlowbite();
  }
}
