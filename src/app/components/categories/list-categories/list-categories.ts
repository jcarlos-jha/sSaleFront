import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/categories/category-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-categories.html',
  styleUrls: ['./list-categories.css'],
})
export class ListCategories implements OnInit{
  categories: any[] = [];
  loading = true;
  
  constructor(
    private categoryService : CategoryService,
    private cd: ChangeDetectorRef
  )
  {}
  ngOnInit(): void {
    //throw new Error('Method not implemented.');
    this.loadCategories();
  }

  loadCategories(){
    this.categoryService.getActiveCategories()
      .subscribe({
        next : (categories) => {
          this.categories = categories;
          console.log("categories : ",this.categories)
          this.loading = false;
          this.cd.detectChanges();
        },
        error : (error) => {
          console.error('Error al obtener las categorias : ',error);
          this.loading = false;
        }
      })

  }

}
