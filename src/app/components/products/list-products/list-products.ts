import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ProductService } from '../../../services/product-service';
import { error } from 'console';
import { CommonModule } from '@angular/common';
import { SaleForm } from "../../sale/sale-form/sale-form";
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-products',
  standalone: true,
  imports: [CommonModule, SaleForm],
  templateUrl: './list-products.html',
  styleUrl: './list-products.css',
})
export class ListProducts implements OnInit{

  @Output() productsSelected = new EventEmitter<any[]>();

  products: any[] =[];
  selectedProducts: any[] = [];
  loading = true;
  //showSaleForm = false;

  constructor(
    private productService : ProductService,
    private cd: ChangeDetectorRef,
    private router: Router
  ){}
  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(){
    this.productService.getAvailableProducts()
      .subscribe({
        next: (products) => {
          this.products = products;
          console.log("listado : ",this.products);
          this.loading = false;
          this.cd.detectChanges();
        },
        error :(error) =>{
          console.error('Error al obtener los productos : ',error);
          this.loading = false;
        }
      })
  }

  onProductSelection(product: any, event: any) {
    if (event.target.checked) {
      this.selectedProducts.push(product);
    } else {
      this.selectedProducts = this.selectedProducts.filter(p => p.id !== product.id);
    }
  }

  isProductSelected(product: any): boolean {
    return this.selectedProducts.some(p => p.id === product.id);
  }

  getSelectedCount(): number {
    return this.selectedProducts.length;
  }

  hasMultipleSelected(): boolean {
    return this.selectedProducts.length > 1;
  }
  


 goToSaleForm() {
    /*if (this.selectedProducts.length > 1) {
      // Convertir array a string JSON para pasar por URL
      const productsString = encodeURIComponent(JSON.stringify(this.selectedProducts));
      this.router.navigate(['/sale-form', productsString]);
    }*/
  }
}
