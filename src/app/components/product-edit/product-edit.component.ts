import { Component } from '@angular/core';
import {  OnInit } from '@angular/core'; 
import { ActivatedRoute, Router } from '@angular/router'; 
import { ProductsService } from '../../products.service'; 
import { FormBuilder, FormGroup, Validators } from 
'@angular/forms'; 
@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.css'
})
export class ProductEditComponent implements OnInit { 
  productId: number;  // Identifiant du produit à éditer 
  productFormGroup!: FormGroup;   
  submitted: boolean = false;  
  constructor( 
    private activatedRoute: ActivatedRoute,   
    private productsService: ProductsService,   
    private fb: FormBuilder,   
    private router: Router   
  ) { this.productId = +activatedRoute.snapshot.params['id'];}
  ngOnInit(): void { 
    this.productsService.getProduct(this.productId) 
      .subscribe( 
        product => { 
          console.log("Loaded product:", product);    
          this.productFormGroup = this.fb.group({ 
            id: [product.id], 
            name: [product.name, Validators.required],  
            price: [product.price, Validators.required],   
            quantity: [product.quantity, Validators.required], 
            selected: [product.selected],              
available: [product.available]            });}, 
        error => { 
          console.error("Error loading product", error);        
    alert("Failed to load product data. Please try again.");} 
);} 
 
  onUpdateProduct() { 
    this.submitted = true;   
    if (this.productFormGroup.invalid) return;   
    console.log("Form Data:", this.productFormGroup.value); 
this.productsService.updateProduct(this.productFormGroup.value)
 .subscribe( 
      data => { alert("Success! Product updated.");          
this.router.navigate(['/products']); }, 
      error => { 
        console.error("Error updating product", error);        
  alert("Failed to update product. Please try again.");        
} 
    ); 
  } 
} 