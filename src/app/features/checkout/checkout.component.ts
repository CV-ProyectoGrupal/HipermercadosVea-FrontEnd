import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, switchMap, map, catchError, of } from 'rxjs';
import { Direccion, MedioPago } from '../../core/interfaces/pedido.interface';
import { CartService } from '../../core/services/cart.service';
import { CheckoutService } from '../../core/services/checkout.service';
import { ClienteService } from '../../core/services/cliente.service';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, RouterLink],
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  protected readonly cart = inject(CartService);
  private readonly clienteService = inject(ClienteService);
  private readonly checkoutService = inject(CheckoutService);
  private readonly router = inject(Router);

  protected readonly direcciones = signal<Direccion[]>([]);
  protected readonly medios = signal<MedioPago[]>([]);
  protected readonly direccionId = signal<number | null>(null);
  protected readonly medioPagoId = signal<number | null>(null);
  protected readonly alias = signal('');
  protected readonly direccion = signal('');
  protected readonly referencia = signal('');
  protected readonly formularioAbierto = signal(false);
  protected readonly cargando = signal(true);
  protected readonly pagando = signal(false);
  protected readonly error = signal('');

  ngOnInit(): void {
    if (!this.cart.items().length) {
      this.router.navigate(['/cart']);
      return;
    }
    forkJoin({
      direcciones: this.clienteService.direcciones(),
      medios: this.checkoutService.mediosPago(),
    }).subscribe({
      next: ({ direcciones, medios }) => {
        this.direcciones.set(direcciones);
        this.medios.set(medios);
        const preferida = direcciones.find((d) => d.esPredeterminada) ?? direcciones[0];
        this.direccionId.set(preferida?.id ?? null);
        this.formularioAbierto.set(!preferida);
        if (medios.length) {
          this.medioPagoId.set(medios[0].id);
          this.cart.loadCotizacion(medios[0].id);
        }
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No pudimos cargar tus datos de compra.');
        this.cargando.set(false);
      },
    });
  }

  protected elegirMedioPago(id: number): void {
    this.medioPagoId.set(id);
    this.cart.loadCotizacion(id);
  }

  protected guardarDireccion(event: Event): void {
    event.preventDefault();
    const direccion = this.direccion().trim();
    const zonaId = this.cart.distritoId();
    if (!direccion || !zonaId) {
      this.error.set('Ingresa la dirección de entrega.');
      return;
    }
    this.error.set('');
    this.clienteService
      .crearDireccion({
        alias: this.alias().trim() || null,
        direccion,
        referencia: this.referencia().trim() || null,
        zonaId,
        esPredeterminada: this.direcciones().length === 0,
      })
      .subscribe({
        next: (nueva) => {
          this.direcciones.update((lista) => [nueva, ...lista]);
          this.direccionId.set(nueva.id);
          this.alias.set('');
          this.direccion.set('');
          this.referencia.set('');
          this.formularioAbierto.set(false);
        },
        error: (err) => this.error.set(this.mensaje(err, 'No pudimos guardar la dirección.')),
      });
  }

  protected pagar(): void {
    const carritoId = this.cart.cartId();
    const direccionId = this.direccionId();
    const medioPagoId = this.medioPagoId();
    if (!carritoId || !direccionId || !medioPagoId) {
      this.error.set('Elige una dirección y un medio de pago.');
      return;
    }
    this.error.set('');
    this.pagando.set(true);
    this.checkoutService
      .crearPedido({ carritoId, direccionId, medioPagoId })
      .pipe(
        switchMap((pedido) =>
          this.checkoutService.pagar(pedido.numero).pipe(
            map((pago) => pago.numero),
            catchError(() => of(pedido.numero)),
          ),
        ),
      )
      .subscribe({
        next: (numero) => {
          this.cart.vaciar();
          this.router.navigate(['/pedido', numero]);
        },
        error: (err) => {
          this.error.set(this.mensaje(err, 'No pudimos completar el pago.'));
          this.pagando.set(false);
        },
      });
  }

  private mensaje(err: unknown, porDefecto: string): string {
    const error = err as { error?: { mensaje?: string; message?: string } };
    return error?.error?.mensaje ?? error?.error?.message ?? porDefecto;
  }
}
