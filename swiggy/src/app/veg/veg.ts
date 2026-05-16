import { Component } from '@angular/core';

@Component({
  selector: 'app-veg',
  standalone: false,
  templateUrl: './veg.html',
  styleUrl: './veg.css',
})
export class Veg {
    vegFoods = [
    {
      name: 'Paneer Butter Masala',
      description: 'Creamy, rich curry with soft paneer cubes.',
      image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2014/11/paneer-butter-masala-recipe-2.jpg'
    },
    {
      name: 'Palak Paneer',
      description: 'Paneer cooked in smooth spinach gravy.',
      image: 'https://www.cookwithmanali.com/wp-content/uploads/2019/08/Palak-Paneer.jpg'
    },
    {
      name: 'Dal Makhani',
      description: 'Buttery black lentils cooked to perfection.',
      image: 'https://www.cookwithmanali.com/wp-content/uploads/2015/01/Restaurant-Style-Dal-Makhani-Recipe.jpg'
    }
  ];

}
