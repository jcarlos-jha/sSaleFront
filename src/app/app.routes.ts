import { Routes } from '@angular/router';
import { SaleForm } from './components/sale/sale-form/sale-form';
import { ListProducts } from './components/products/list-products/list-products';
import { ListCategories } from './components/categories/list-categories/list-categories';

export const routes: Routes = [
    {
        path:'',component:ListProducts
    },
    {
        path:'categories',component:ListCategories
    }

    
];
