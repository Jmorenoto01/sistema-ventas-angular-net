import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-detail-sale-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-sale-page.html',
  styleUrl: './detail-sale-page.css'
})
export class DetailSalePage implements OnInit {
  sale: any = null;

  paymentTypes: { [key: number]: { name: string; badgeClass: string } } = {
  1: { name: 'Cash', badgeClass: 'bg-success' },
  2: { name: 'Card', badgeClass: 'bg-primary' },
  3: { name: 'Transfer', badgeClass: 'bg-warning text-dark' }
 };

  constructor(private route: ActivatedRoute, private apiService: ApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.apiService.getSaleById(id).subscribe({
      next: (data: any) => {
        this.sale = data;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  getPaymentTypeName(id: number): string {
    return this.paymentTypes[id]?.name || 'Unknown';
  }

  getPaymentTypeBadge(id: number): string {
    return this.paymentTypes[id]?.badgeClass || 'bg-secondary';
  }
}