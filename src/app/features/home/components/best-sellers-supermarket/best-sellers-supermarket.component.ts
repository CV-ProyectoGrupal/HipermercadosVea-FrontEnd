import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductCardComponent } from '../../../../shared/components/product-card/product-card.component';
import { CarouselComponent } from '../../../../shared/components/carousel/carousel.component';
import { CatalogoService } from '../../../../core/services/catalogo.service';
import { Product } from '../../../../core/models/plaza-vea.model';

@Component({
  selector: 'app-best-sellers-supermarket',
  imports: [ProductCardComponent, CarouselComponent],
  templateUrl: './best-sellers-supermarket.component.html',
})
export class BestSellersSupermarketComponent implements OnInit {
  private readonly catalogo = inject(CatalogoService);
  protected readonly products = signal<Product[]>([]);

  ngOnInit() {
    this.catalogo.productos().subscribe({
      next: (products) => this.products.set(products),
      error: (error) => console.error(error),
    });
  }
}
