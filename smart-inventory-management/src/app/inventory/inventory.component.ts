import { Component, OnInit } from '@angular/core';
import { InventoryService } from '../inventory.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css']
})
export class InventoryComponent implements OnInit {
  items: any[] = [];

  constructor(private inventoryService: InventoryService, private router: Router) {}

  ngOnInit(): void {
    this.loadItems(); // Load items initially
  }

  loadItems() {
    this.inventoryService.getItems().subscribe(items => {
      this.items = items;
    });
  }

  onSold(item: any) {
    // Pass the item to the sales component
    this.router.navigate(['/sales', { item: JSON.stringify(item) }]);
  }

  onDelete(item: any) {
    this.inventoryService.deleteItem(item.productID).subscribe(() => {
      // Remove the deleted item from the local array
      this.items = this.items.filter(i => i.productID !== item.productID);
      console.log('Item deleted successfully');
    }, error => {
      console.error('Error deleting item:', error);
    });
  }
}
