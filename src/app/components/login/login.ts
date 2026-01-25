import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  step = 1;
  email = '';
  code = '';
  message = '';

  constructor(private api: ApiService) {}

  sendCode() {
    this.api.sendCode(this.email).subscribe(() => {
      this.step = 2;
      this.message = 'Код отправлен на почту';
    });
  }

  verifyCode() {
    this.api.verifyCode(this.email, this.code).subscribe({
      next: () => {
        this.message = 'Успешный вход';
      },
      error: () => {
        this.message = 'Неверный код';
      }
    });
  }
}