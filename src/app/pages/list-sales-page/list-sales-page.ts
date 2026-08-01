import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-list-sales-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-sales-page.html',
  styleUrl: './list-sales-page.css'
})
export class ListSalesPage implements OnInit {
  allSales: any[] = [];
  pagedSales: any[] = [];

  page = 1;
  pageSize = 5;
  totalPages = 1;

 paymentTypes: { [key: number]: { name: string; badgeClass: string } } = {
  1: { name: 'Cash', badgeClass: 'bg-success' },
  2: { name: 'Card', badgeClass: 'bg-primary' },
  3: { name: 'Transfer', badgeClass: 'bg-warning text-dark' }
};

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getSales().subscribe({
      next: (data: any) => {
        this.allSales = data;
        this.totalPages = Math.ceil(this.allSales.length / this.pageSize) || 1;
        this.updatePage();
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  updatePage(): void {
    const start = (this.page - 1) * this.pageSize;
    this.pagedSales = this.allSales.slice(start, start + this.pageSize);
  }

  goToPage(p: number): void {
    if (p < 1 || p > this.totalPages) return;
    this.page = p;
    this.updatePage();
  }

  getPaymentTypeName(id: number): string {
    return this.paymentTypes[id]?.name || 'Unknown';
  }

  getPaymentTypeBadge(id: number): string {
    return this.paymentTypes[id]?.badgeClass || 'bg-secondary';
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}