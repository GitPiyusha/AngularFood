import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AddCards } from './MyComponents/add-cards/add-cards';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, AddCards],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  searchText = '';
  foods: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

    // 🔥 LOAD FROM LOCAL STORAGE FIRST
    const storedFoods = localStorage.getItem('foods');
    if (storedFoods) {
      this.foods = JSON.parse(storedFoods);
    }

    // 🔥 ALWAYS SYNC WITH BACKEND
    this.loadFoods();
  }

  loadFoods(): void {
    this.http.get<any[]>('http://localhost:3000/api/foods')
      .subscribe(data => {
        this.foods = data;

        // 🔥 SAVE TO LOCAL STORAGE
        localStorage.setItem('foods', JSON.stringify(data));
      });
  }

  deleteFood(id: number): void {
    this.http.delete(`http://localhost:3000/api/foods/${id}`)
      .subscribe(() => this.loadFoods());
  }

  // ✅ FILTER AS A GETTER (NO ASSIGNMENT EVER)
  get filteredFoods() {
    return this.foods.filter(food =>
      food.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
