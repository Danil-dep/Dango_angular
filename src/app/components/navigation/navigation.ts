import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navigation.html',
  styleUrls: ['./navigation.css']
})
export class NavigationComponent implements OnInit {
  isSticky = false;
  isBrowser = false;
  
  // Список из 9 элементов с нумерацией
  navItems = [
    { id: 'hero', number: '01', name: 'Главная', icon: '⌂' },
    { id: 'about', number: '02', name: 'О нас', icon: 'ℹ' },
    { id: 'menu', number: '03', name: 'Меню', icon: '🍽' },
    { id: 'specials', number: '04', name: 'Специальные предложения', icon: '⭐' },
    { id: 'gallery', number: '05', name: 'Галерея', icon: '🖼' },
    { id: 'events', number: '06', name: 'Мероприятия', icon: '🎉' },
    { id: 'reviews', number: '07', name: 'Отзывы', icon: '💬' },
    { id: 'team', number: '08', name: 'Наша команда', icon: '👨‍🍳' },
    { id: 'contact', number: '09', name: 'Контакты', icon: '✉' }
  ];

  ngOnInit() {
    this.isBrowser = typeof window !== 'undefined';
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser) return;
    const offset = window.pageYOffset || document.documentElement.scrollTop;
    this.isSticky = offset > 100;
  }

  scrollTo(sectionId: string) {
    if (!this.isBrowser) return;
    
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const navigationHeight = 60;
      const totalOffset = headerHeight + navigationHeight;
      
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - totalOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  getActiveSection(): string {
    if (!this.isBrowser) return 'hero';
    
    try {
      const sections = this.navItems.map(item => item.id);
      const scrollPosition = window.pageYOffset + 150;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          return sections[i];
        }
      }
      return 'hero';
    } catch (error) {
      return 'hero';
    }
  }
}