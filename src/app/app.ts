import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListProducts } from "./components/products/list-products/list-products";
import { ListCategories } from "./components/categories/list-categories/list-categories";
import { CommonModule } from '@angular/common';
import { FormCategories } from "./components/categories/form-categories/form-categories";
import { FormProduct } from "./components/products/form-product/form-product";
import { ReactiveFormsModule } from '@angular/forms';
import { Menu } from "./menu/menu";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Menu
],templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /*protected readonly title = signal('ventasFront');

  vista: string = 'productos'; // vista inicial

  mostrar(opcion: string) {
    this.vista = opcion;
  }
  */

}

