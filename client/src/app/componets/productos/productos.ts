import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit {
  productos: any[] = [];
  errorMensaje: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getProductos().subscribe({
      next: (data: any) => {
        this.productos = data;
      },
      error: (err: any) => {
        this.errorMensaje = 'Error al conectar con la API de ASP.NET Core';
        console.error(err);
      }
    });
  }
}