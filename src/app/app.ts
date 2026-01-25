import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { NavigationComponent } from './components/navigation/navigation';
import { HeroComponent } from './components/hero/hero';
import { NewComponent } from './components/new/new';
import { MenuComponent } from './components/menu/menu';
import { GalleryComponent } from './components/gallery/gallery';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import { AboutComponent } from './components/about/about';
import { AccountComponent } from './components/account/account';
import { NewsComponent } from './components/news/news';
import { CartComponent } from './components/cart/cart';
import { TablesComponent } from './components/tables/tables';
import { LoginComponent } from './components/login/login'
import { HttpClient } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    NavigationComponent,
    HeroComponent,
    NewComponent,
    MenuComponent,
    GalleryComponent,
    ContactComponent,
    AboutComponent,
    AccountComponent,
    NewsComponent,
    CartComponent,
    TablesComponent,
    FooterComponent,
    LoginComponent,
    RouterOutlet
  ],
  templateUrl: './app.html'
})
export class App {
  title = 'dango-restaurant';

  message = '';

  constructor(private http: HttpClient) {}

  load() {
    this.http
      .get<any>('http://26.251.234.116:8000/api/Hello')
      .subscribe(res => {
        this.message = res.message;
      });
  }
}