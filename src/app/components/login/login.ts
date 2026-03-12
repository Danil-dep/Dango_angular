import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ← добавь этот импорт
import { CommonModule } from '@angular/common'; // скорее всего тоже нужен

@Component({
  selector: 'app-login',
  standalone: true, // ← убедись, что это есть
  imports: [CommonModule, FormsModule], // ← добавь FormsModule сюда
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  // Управление шагами
  step = 1;
  
  // Поля формы
  email = '';
  code = ''; // для [(ngModel)]="code"
  verificationCode = ''; // если используется где-то в логике
  
  // Видимость полей
  showCodeField = false;
  
  // Состояния
  isLoading = false;
  codeResent = false;
  
  // Таймер
  countdown = 0;
  private countdownInterval: any;
  
  // Сообщения
  message = '';
  
  // Методы
  sendCode() {
    // Логика отправки кода
    console.log('Отправка кода на email:', this.email);
    this.isLoading = true;
    
    // Симуляция запроса
    setTimeout(() => {
      this.showCodeField = true;
      this.isLoading = false;
      this.message = 'Код отправлен на email';
      this.startCountdown(60); // 60 секунд таймера
    }, 1000);
  }
  
  resendCode() {
    console.log('Повторная отправка кода');
    this.codeResent = true;
    this.startCountdown(60);
    
    setTimeout(() => {
      this.codeResent = false;
    }, 3000);
  }
  
  verifyCode() {
    console.log('Проверка кода:', this.code);
    this.isLoading = true;
    
    // Симуляция проверки
    setTimeout(() => {
      this.isLoading = false;
      this.message = 'Успешный вход!';
    }, 1000);
  }
  
  cancel() {
    console.log('Отмена');
    this.step = 1;
    this.showCodeField = false;
    this.email = '';
    this.code = '';
    this.message = '';
  }
  
  loginWithSocial(provider: string) {
    console.log('Вход через', provider);
    this.isLoading = true;
    
    setTimeout(() => {
      this.isLoading = false;
      this.message = `Вход через ${provider} выполнен`;
    }, 1000);
  }
  
  startCountdown(seconds: number) {
    this.countdown = seconds;
    
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
    
    this.countdownInterval = setInterval(() => {
      if (this.countdown > 0) {
        this.countdown--;
      } else {
        clearInterval(this.countdownInterval);
      }
    }, 1000);
  }
  
  ngOnDestroy() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }
}