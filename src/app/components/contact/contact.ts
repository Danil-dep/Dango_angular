import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.contactForm);
    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
    this.contactForm = { name: '', email: '', phone: '', message: '' };
  }
}