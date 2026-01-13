import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from '../inventory.service';

@Component({
  selector: 'app-product',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductComponent implements OnInit {
  productForm: FormGroup;
  products: any[] = [];

  constructor(private formBuilder: FormBuilder, private inventoryService: InventoryService) {
    this.productForm = this.formBuilder.group({
      ProductID: ['', Validators.required],
      ProductName: ['', Validators.required],
      Catagory: ['', Validators.required],
      Description: [''],
      Quantity: ['', [Validators.required, Validators.min(1)]],
      Price: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.inventoryService.getItems().subscribe(
      items => {
        this.products = items;
      },
      error => {
        console.error('Error fetching products:', error);
      }
    );
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.inventoryService.addItem(this.productForm.value).subscribe(() => {
        this.productForm.reset();
        this.loadProducts(); // Reload the products to reflect the new addition
        console.log('Product added successfully');
      }, error => {
        console.error('Error adding product:', error);
      });
    }
  }

  onReset(): void {
    this.productForm.reset();
  }

  onDelete(): void {
    // Implement delete logic if needed
    // Example: Clear specific form fields
    this.productForm.patchValue({
      ProductID: '',
      ProductName: '',
      Catagory: '',
      Description: '',
      Quantity: '',
      Price: ''
    });
  }

  editProduct(product: any): void {
    this.productForm.patchValue(product);
  }

  deleteProduct(productId: string): void {
    this.inventoryService.deleteItem(productId).subscribe(() => {
      this.loadProducts(); // Reload the products to reflect the deletion
      console.log('Product deleted successfully');
    }, error => {
      console.error('Error deleting product:', error);
    });
  }
}
