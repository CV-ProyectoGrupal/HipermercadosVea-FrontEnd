import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PedidoResumen, etiquetaEstado } from '../../core/interfaces/pedido.interface';
import { CheckoutService } from '../../core/services/checkout.service';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, RouterLink],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly checkoutService = inject(CheckoutService);

  protected readonly pedidos = signal<PedidoResumen[]>([]);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly etiqueta = etiquetaEstado;

  ngOnInit(): void {
    this.checkoutService.misPedidos().subscribe({
      next: (page) => {
        this.pedidos.set(page.contenido);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No pudimos cargar tus pedidos.');
        this.cargando.set(false);
      },
    });
  }
}
