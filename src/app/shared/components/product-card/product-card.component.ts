import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { StoreContextService } from '../../../core/services/store-context.service';
import { Product } from '../../../core/models/plaza-vea.model';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  protected readonly cartService = inject(CartService);
  protected readonly storeContext = inject(StoreContextService);
  protected added = signal(false);

  protected get productSlug(): string {
    return this.product.slug ?? '';
  }

  protected onSelectProduct() {
    this.storeContext.setFromProduct(this.product);
  }

  addToCart() {
    this.cartService.addToCart(this.product);
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1200);
  }
}