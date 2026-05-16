import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  carouselItems = [
    {
      name: 'Paneer Butter Masala',
      description: 'Rich and creamy paneer curry.',
      image: 'https://cdn.pixabay.com/photo/2020/03/18/07/19/dish-4943028_1280.jpg'
    },
    {
      name: 'Butter Chicken',
      description: 'Delicious creamy butter chicken.',
      image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1024&q=80'
    },
    {
      name: 'Pav Bhaji',
      description: 'Spicy vegetable mash with buttered pav.',
      image: 'https://media.istockphoto.com/id/1327433011/photo/pav-bhaji-indian-street-food-bharuch-gujarat-india.jpg?s=1024x1024&w=is&k=20&c=yqNWDvfbfgglUykVFxIZlz3iftt8Em8cA3BSuKoAyV4='
    },
    {
      name: 'Food',
      description: 'Healthy Tasty Food.',
      image: 'https://media.istockphoto.com/id/1829241109/photo/enjoying-a-brunch-together.jpg?s=1024x1024&w=is&k=20&c=QPHFTWoscwMSXOEGKoAKOjlCnMGszppFBrqQHdy4EGc='
    }
  ];

}
