import { Injectable } from '@angular/core';
import { Dish } from '../models/dish.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private dishes: Dish[] = [
    {
      id: 1,
      name: 'Данго классическое',
      description: 'Традиционные японские сладкие шарики с соусом',
      price: 450,
      category: 'desserts',
      image: 'assets/images/dango-classic.jpg',
      popular: true
    },
    {
      id: 2,
      name: 'Данго с матчей',
      description: 'Зеленые рисовые шарики с порошком матча',
      price: 520,
      category: 'desserts',
      image: 'assets/images/dango-matcha.jpg',
      popular: true
    },
    {
      id: 3,
      name: 'Сакура данго',
      description: 'Нежные шарики с ароматом сакуры',
      price: 480,
      category: 'desserts',
      image: 'assets/images/dango-sakura.jpg',
      popular: false
    },
    {
      id: 4,
      name: 'Рамен с данго',
      description: 'Традиционный японский суп с добавлением данго',
      price: 680,
      category: 'main',
      image: 'assets/images/ramen.jpg',
      popular: true
    },
    {
      id: 5,
      name: 'Сет "Сакура"',
      description: 'Ассорти из разных видов данго',
      price: 1200,
      category: 'sets',
      image: 'assets/images/set-sakura.jpg',
      popular: true
    },
    {
      id: 6,
      name: 'Зеленый чай',
      description: 'Традиционный японский зеленый чай',
      price: 250,
      category: 'drinks',
      image: 'assets/images/green-tea.jpg',
      popular: false
    }
  ];

  getDishes() {
    return this.dishes;
  }

  getPopularDishes() {
    return this.dishes.filter(dish => dish.popular);
  }

  getDishesByCategory(category: string) {
    return this.dishes.filter(dish => dish.category === category);
  }
}