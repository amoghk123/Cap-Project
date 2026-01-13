import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from '../inventory.service';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.css']
})
export class AddItemComponent implements OnInit {
  itemForm: FormGroup;

  constructor(private formBuilder: FormBuilder, private inventoryService: InventoryService) {
    this.itemForm = this.formBuilder.group({
      productName: ['', Validators.required],
      category: ['', Validators.required],
      description: [''],
      quantity: ['', [Validators.required, Validators.min(1)]],
      price: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Optional: Any initialization logic you want to perform when the component initializes
  }

  onSubmit(): void {
    if (this.itemForm.valid) {
      console.log(this.itemForm.value)
      console.log('Item added successfully');
      this.inventoryService.addItem(this.itemForm.value).subscribe(() => {
        console.log('Item added successfully');
        this.itemForm.reset();
      }, error => {
        console.error('Error adding item:', error);
        this.itemForm.reset();
      });
    }
  }

  onReset(): void {
    this.itemForm.reset();
  }

  onDelete(): void {
    // Implement delete logic if needed
    // Example: Clear specific form fields
    this.itemForm.patchValue({
      productID: '',
      productName: '',
      category: '',
      description: '',
      quantity: '',
      price: ''
    });
  }
}
