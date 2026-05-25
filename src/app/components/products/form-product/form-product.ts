import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../services/categories/category-service';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../services/product-service';
import { CategorySelect } from "../../categories/category-select/category-select";

@Component({
  selector: 'app-form-product',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    CategorySelect
],
  templateUrl: './form-product.html',
  styleUrl: './form-product.css',
})
export class FormProduct implements OnInit{
  productForm: FormGroup;
  categories: any[] = [];
  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private productService : ProductService,
  ){

    this.productForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(3)]],
      pricePurchase: [null, [Validators.required, Validators.min(0.01)]],
      datePurchase: ['', Validators.required],
      categoryId: [null, Validators.required],
    });
  }
  ngOnInit(): void {
    //throw new Error('Method not implemented.');
    //this.loadCategories();
    //console.log("categorieas  :",this.categories)
  }
  onSubmit(): void {
    
    if (this.productForm.invalid) return;
    console.log("form >> : ",this.productForm.value)
    const formValue: ProductForm = this.productForm.value;
    console.log('Datos a enviar:', {
      description: formValue.description,
      pricePurchase: formValue.pricePurchase,
      datePurchase: formValue.datePurchase,
      categoryId: formValue.categoryId,
    });
    
    this.productService.createProduct(formValue)
      .subscribe({
        next: () => {
          alert("creado de manera correcta")
          console.log("creado");      
        },
        error: (err) => {
          console.error(err);
          console.log("error al guardar")
        }
      })
  }

    loadCategories(){
    this.categoryService.getActiveCategories()
      .subscribe({
        next : (categories) => {
          this.categories = categories;
          console.log("categories : ",this.categories)
          //this.loading = false;
          //this.cd.detectChanges();
        },
        error : (error) => {
          console.error('Error al obtener las categorias : ',error);
         // this.loading = false;
        }
      })

      

  }
  onCategorySelected(categoryId: number) {
  this.productForm.patchValue({
    categoryId: categoryId
  });
}
}
export interface Category {
  id: number;
  name: string;
  // otros campos que tu API retorne
}

export interface ProductForm {
  description: string;
  pricePurchase: number;
  datePurchase: string; // ISO string yyyy-MM-ddThh:mm
  categoryId: number;
}