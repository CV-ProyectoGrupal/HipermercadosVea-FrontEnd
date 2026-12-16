import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { CartIconComponent } from '../../shared/icons/cart-icon/cart-icon.component';
import { TicketIconComponent } from '../../shared/icons/ticket-icon/ticket-icon.component';
import { LoginModalComponent } from '../../shared/components/login-modal/login-modal.component';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, CartIconComponent, TicketIconComponent, LoginModalComponent],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  protected readonly cartService = inject(CartService);
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly codigoCupon = signal('');
  protected readonly loginAbierto = signal(false);

  aplicarCupon() {
    const codigo = this.codigoCupon().trim();
    if (!codigo) return;
    this.cartService.aplicarCupon(codigo);
    this.codigoCupon.set('');
  }

  protected continuar() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/checkout']);
      return;
    }
    this.loginAbierto.set(true);
  }

  protected despuesDelLogin() {
    this.loginAbierto.set(false);
    if (this.auth.isLoggedIn()) this.router.navigate(['/checkout']);
  }
}
