import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartIconComponent } from '../../shared/icons/cart-icon/cart-icon.component';
import { TicketIconComponent } from '../../shared/icons/ticket-icon/ticket-icon.component';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, CartIconComponent, TicketIconComponent],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  protected readonly cartService = inject(CartService);
  protected readonly codigoCupon = signal('');

  aplicarCupon() {
    const codigo = this.codigoCupon().trim();
    if (!codigo) return;
    this.cartService.aplicarCupon(codigo);
    this.codigoCupon.set('');
  }
}
