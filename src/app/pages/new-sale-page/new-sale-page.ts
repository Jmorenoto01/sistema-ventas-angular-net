import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ApiService } from '../../services/api';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-new-sale-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './new-sale-page.html',
  styleUrl: './new-sale-page.css'
})
export class NewSalePage {
  saleForm: FormGroup;

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.saleForm = this.fb.group({
      customerName: ['', Validators.required],
      paymentTypeId: ['', Validators.required],
      products: this.fb.array([this.createProductRow()])
    });
  }

  get products(): FormArray {
    return this.saleForm.get('products') as FormArray;
  }

  createProductRow() {
    return this.fb.group({
      productName: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  addProduct(): void {
    this.products.push(this.createProductRow());
  }

  removeProduct(index: number): void {
    if (this.products.length > 1) {
      this.products.removeAt(index);
    }
  }

  getSubtotal(index: number): number {
    const row = this.products.at(index);
    const quantity = row.get('quantity')?.value || 0;
    const unitPrice = row.get('unitPrice')?.value || 0;
    return quantity * unitPrice;
  }

  getTotal(): number {
    let total = 0;
    for (let i = 0; i < this.products.length; i++) {
      total += this.getSubtotal(i);
    }
    return total;
  }

  saveSale(): void {
    if (this.saleForm.invalid) {
      this.saleForm.markAllAsTouched();
      return;
    }

    const formValue = this.saleForm.value;

    const sale = {
      customerName: formValue.customerName,
      paymentTypeId: Number(formValue.paymentTypeId),
      totalAmount: this.getTotal(),
      saleDetails: formValue.products.map((p: any) => ({
        productName: p.productName,
        quantity: p.quantity,
        unitPrice: p.unitPrice
      }))
    };

    this.apiService.postSale(sale).subscribe({
      next: (response: any) => {
        Swal.fire({
          icon: 'success',
          title: `sale number: ${response.id} registered!`,
          confirmButtonText: 'OK'
        }).then(() => {
          this.resetForm();
        });
      },
      error: (err: any) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error registering the sale',
          text: 'Please check that the backend is running.'
        });
      }
    });
  }

  resetForm(): void {
    this.saleForm.reset();
    while (this.products.length > 1) {
      this.products.removeAt(0);
    }
    this.products.at(0).reset({ quantity: 1, unitPrice: 0 });
  }
}