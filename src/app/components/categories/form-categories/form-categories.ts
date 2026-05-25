import { Component } from '@angular/core';
import { CategoryService } from '../../../services/categories/category-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './form-categories.html',
  styleUrl: './form-categories.css',
})
export class FormCategories {
   category = {
    name: ''
  };

  loading = false;
  message = '';

  constructor(private categoryService: CategoryService) {}

  saveCategory() {
    if (!this.category.name.trim()) {
      this.message = 'El nombre es requerido';
      return;
    }

    this.loading = true;

    this.categoryService.createCategory(this.category)
      .subscribe({
        next: () => {
          this.message = 'Categoría creada correctamente ';
          this.category = { name: '' };
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.message = 'Error al crear categoría';
          this.loading = false;
        }
      });
  }
}
