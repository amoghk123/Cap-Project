import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from './inventory.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Smart Inventory Management System';
  productForm: FormGroup;
  products: any[] = [];
  editingProductId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private inventoryService: InventoryService
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.inventoryService.getItems().subscribe(data => {
      this.products = data;
    });
  }

  onSubmit() {
    if (this.editingProductId === null) {
      this.inventoryService.addItem(this.productForm.value).subscribe(() => {
        this.loadProducts();
        this.productForm.reset();
      });
    } else {
      this.inventoryService.updateItem(this.editingProductId.toString(), this.productForm.value).subscribe(() => {
        this.loadProducts();
        this.productForm.reset();
        this.editingProductId = null;
      });
    }
  }

  deleteProduct(productId: number) {
    this.inventoryService.deleteItem(productId.toString()).subscribe(() => {
      this.loadProducts();
    });
  }

  editProduct(product: any) {
    this.editingProductId = product.ProductID;
    this.productForm.patchValue(product);
  }

  onReset() {
    this.productForm.reset();
    this.editingProductId = null;
  }
}
