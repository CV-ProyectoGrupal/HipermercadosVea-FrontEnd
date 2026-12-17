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
      error: (err) => {
        this.error.set(this.mensaje(err, 'No encontramos ese pedido.'));
        this.cargando.set(false);
      },
    });
  }

  private mensaje(err: unknown, porDefecto: string): string {
    const error = err as { status?: number; error?: { mensaje?: string; message?: string } };
    if (error?.status === 401) return 'Sesión no válida. Inicia sesión otra vez.';
    return error?.error?.mensaje ?? error?.error?.message ?? porDefecto;
  }
}
