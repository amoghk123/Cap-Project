import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = 'https://localhost:7115/api/Inventry'; // Replace with your actual API endpoint
  private inventorySubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);

  constructor(private http: HttpClient) {
    this.fetchInventory();
  }

  // Fetch inventory items
  fetchInventory(): void {
    this.http.get<any[]>(this.apiUrl).pipe(
      map(response => {
        this.inventorySubject.next(response);
      })
    ).subscribe();
  }

  // Get observable of inventory items
  getItems(): Observable<any[]> {
    return this.inventorySubject.asObservable();
  }

  // Add new item to inventory
  addItem(itemData: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, itemData).pipe(
      map(response => {
        const currentInventory = this.inventorySubject.getValue();
        this.inventorySubject.next([...currentInventory, response]);
        return response;
      })
    );
  }

  // Delete item from inventory
  deleteItem(itemId: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${itemId}`).pipe(
      map(response => {
        const currentInventory = this.inventorySubject.getValue();
        this.inventorySubject.next(currentInventory.filter(item => item.id !== itemId));
        return response;
      })
    );
  }

  // Update item in inventory
  updateItem(itemId: string, itemData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${itemId}`, itemData).pipe(
      map(response => {
        const currentInventory = this.inventorySubject.getValue();
        const updatedInventory = currentInventory.map(item => item.id === itemId ? response : item);
        this.inventorySubject.next(updatedInventory);
        return response;
      })
    );
  }
}
