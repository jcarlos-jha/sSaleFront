import { Component, OnInit, Output,EventEmitter } from '@angular/core';
import { CategoryService } from '../../../services/categories/category-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-select',
  imports: [CommonModule],
  templateUrl: './category-select.html',
  styleUrl: './category-select.css',
})
export class CategorySelect implements OnInit{
  categories: any[] = [];

  @Output() categorySelected = new EventEmitter<any>();

  constructor(private categoryService: CategoryService) {

  }

  ngOnInit(): void {
    this.categoryService.getActiveCategories().subscribe(data => {
      console.log("listado componente: ",data)
      this.categories = data;
    });
  }
  onChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const id = Number(select.value);

    this.categorySelected.emit(id);
  }

}
