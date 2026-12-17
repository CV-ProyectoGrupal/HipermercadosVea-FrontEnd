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
      error: (err) => {
        this.error.set(this.mensaje(err, 'No pudimos cargar tus pedidos.'));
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
