import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// ✅ CORRECT
import { FoodService } from '../../services/food.service';

@Component({
  selector: 'app-add-cards',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSlideToggleModule],
  templateUrl: './add-cards.html',
  styleUrl: './add-cards.css',
})
export class AddCards {

  @Output() foodAdded = new EventEmitter<void>();

  showAddForm = false;

  newFood = {
    name: '',
    desc: '',
    type: 'veg'
  };

  selectedFile!: File;

  constructor(private foodService: FoodService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  addFood() {
    const formData = new FormData();
    formData.append('name', this.newFood.name);
    formData.append('desc', this.newFood.desc);
    formData.append('image', this.selectedFile);
    formData.append('type', this.newFood.type);

    this.foodService.addFood(formData).subscribe({
      next: () => {
        this.showAddForm = false;
        this.foodAdded.emit(); // ✅ refresh parent
      },
      error: err => console.error(err)
    });
  }
}
