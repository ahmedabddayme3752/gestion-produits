import { Component } from '@angular/core';
import {  OnInit } from '@angular/core'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { ProductsService } from '../../products.service'; 
@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'       
})
export class ProductAddComponent implements OnInit { 
productFormGroup!: FormGroup;  
submitted: boolean = false; 
constructor(private fb: FormBuilder, private productsService: ProductsService) {} 
ngOnInit(): void { 
this.productFormGroup = this.fb.group({ 
name: ["", Validators.required],   
price: [0, Validators.required],    
quantity: [0, Validators.required], 
selected: [true], 
available: [true]    });} 
onSaveProduct() { 
this.submitted = true; 
if (this.productFormGroup.invalid) return;  
this.productsService.save(this.productFormGroup.value).subscribe( 
data => {   alert("Success saving product!");   this.productFormGroup.reset();   this.submitted = false;  
}, 
error => {  console.error("Error saving product", error); alert("Failed to save product. Please try "); } ); }
}

