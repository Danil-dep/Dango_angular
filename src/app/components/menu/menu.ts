import { Component, OnInit } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { MenuService } from '../../services/menu.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  dishes: Dish[] = [];
  categories = ['all', 'desserts', 'main', 'sets', 'drinks'];
  selectedCategory = 'all';

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.dishes = this.menuService.getDishes();
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'all') {
      this.dishes = this.menuService.getDishes();
    } else {
      this.dishes = this.menuService.getDishesByCategory(category);
    }
  }

  getCategoryName(category: string): string {
    const names: {[key: string]: string} = {
      'all': 'Все',
      'desserts': 'Десерты',
      'main': 'Основные блюда',
      'sets': 'Сеты',
      'drinks': 'Напитки'
    };
    return names[category] || category;
  }
}