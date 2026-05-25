import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-sale-form',
  imports: [],
  templateUrl: './sale-form.html',
  styleUrl: './sale-form.css',
})
export class SaleForm implements OnInit{
   @Input() selectedProducts: any[] = [];

  totalAmount: number = 0;
  constructor(){}
  ngOnInit(): void {
  console.log("holas");
    }
  
  
}
