import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByName',
  standalone: true,
  pure: true
})
export class FilterByNamePipe implements PipeTransform {
  transform(foods: any[], searchText: string): any[] {
    if (!foods) return [];
    if (!searchText) return foods;

    const lowerSearch = searchText.toLowerCase();
    return foods.filter(food => 
      food.name.toLowerCase().includes(lowerSearch)
    );
  }
}