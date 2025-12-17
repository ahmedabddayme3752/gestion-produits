import { Component } from '@angular/core';
import {  OnInit } from '@angular/core'; 
import { ProductsService } from '../../products.service';
import { Product } from '../../product'; 
import { Observable, of } from 'rxjs'; 
import { catchError, map, startWith } from 'rxjs/operators'; 
import { AppDataState, DataStateEnum } from '../../state/product.state';
import { Router } from '@angular/router';
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {  
  products$: Observable<AppDataState<Product[]>> | null = null; 
  readonly DataStateEnum = DataStateEnum; 
constructor(private productsService: ProductsService, private router: Router) { } 
ngOnInit(): void { } 
onGetAllProducts() { 
   this.products$ = this.productsService.getAllProducts().pipe( 
      map(data => ({ dataState: DataStateEnum.LOADED, data: data })), 
      startWith({ dataState: DataStateEnum.LOADING }), 
      catchError(err => of({ dataState: DataStateEnum.ERROR, errorMessage: err.message })) );}


      onGetSelectedProducts() { 
    this.products$ = this.productsService.getSelectedProducts().pipe( 
      map(data => ({ dataState: DataStateEnum.LOADED, data: data })), 
      startWith({ dataState: DataStateEnum.LOADING }), 
      catchError(err => of({ dataState: DataStateEnum.ERROR, errorMessage: err.message })) 
    );  } 
    onGetAvailableProducts() { 
    this.products$ = this.productsService.getAvailableProducts().pipe( 
      map(data => ({ dataState: DataStateEnum.LOADED, data: data })), 
      startWith({ dataState: DataStateEnum.LOADING }), 
      catchError(err => of({ dataState: DataStateEnum.ERROR, errorMessage: err.message })) 
    );  } 


    onSearch(dataForm: any) { 
  this.onSearchInput(dataForm);
  }

  onSearchInput(dataForm: any) {
    const keyword = dataForm?.keyword?.trim().toLowerCase(); // Met en minuscules pour éviter les problèmes de casse
    if (!keyword || keyword === '') { 
      // Si le champ est vide, afficher tous les produits
      this.onGetAllProducts();
      return; 
    } 
    this.products$ = this.productsService.searchProducts(keyword).pipe( 
      map(data => ({ 
        dataState: DataStateEnum.LOADED, 
        data: data.filter(product => product.name.toLowerCase().includes(keyword)) })), 
      startWith({ dataState: DataStateEnum.LOADING }), 
      catchError(err => of({ dataState: DataStateEnum.ERROR, errorMessage: err.message })) 
    );
  } 
  onSelect(p: Product) { 
    this.productsService.select(p).subscribe(data => { 
      p.selected = data.selected;  });  } 
    
    
      onDelete(p: Product) { 
    const confirmation = confirm("Are you sure?"); 
    if (confirmation) { 
      this.productsService.deleteProduct(p).subscribe(() => { 
        this.onGetAllProducts(); 
      }); } } 

      onNewProduct() { this.router.navigateByUrl("/newProduct");} 
      onEdit(p: Product) {  this.router.navigateByUrl(`/EditProduct/${p.id}`);}
   }