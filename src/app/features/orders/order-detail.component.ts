import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PedidoDetalle, etiquetaEstado } from '../../core/interfaces/pedido.interface';
import { CheckoutService } from '../../core/services/checkout.service';

@Component({
  selector: 'app-order-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './order-detail.component.html',
})
export class OrderDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly checkoutService = inject(CheckoutService);

  protected readonly pedido = signal<PedidoDetalle | null>(null);
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly etiqueta = etiquetaEstado;

  ngOnInit(): void {
    const numero = this.route.snapshot.paramMap.get('numero') ?? '';
    this.checkoutService.detalle(numero).subscribe({
      next: (pedido) => {
        this.pedido.set(pedido);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No encontramos ese pedido.');
        this.cargando.set(false);
      },
    });
  }
}
