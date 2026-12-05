import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { StoreContextService } from '../../core/services/store-context.service';
import { CatalogoService } from '../../core/services/catalogo.service';
import { Product } from '../../core/models/plaza-vea.model';
import { HomeIconComponent } from '../../shared/icons/home-icon/home-icon.component';
import { ChevronDownIconComponent } from '../../shared/icons/chevron-down-icon/chevron-down-icon.component';
import { findCategoryBySlug } from '../../core/mocks/plaza-vea.mock';

const CATEGORY_LABELS: Record<Product['category'], string> = {
  electro: 'Electro y Hogar',
  supermercado: 'Supermercado',
  flash: 'Ofertas',
  hogar: 'Hogar y Muebles',
};

const CATEGORY_SLUGS: Record<Product['category'], string> = {
  electro: 'electro-y-hogar',
  supermercado: 'supermercado',
  flash: 'ofertas',
  hogar: 'hogar',
};

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink, HomeIconComponent, ChevronDownIconComponent],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  protected readonly cartService = inject(CartService);
  private readonly storeContext = inject(StoreContextService);
  private readonly catalogo = inject(CatalogoService);

  protected readonly product = signal<Product | null>(null);
  protected readonly selectedImage = signal<string>('');
  protected readonly cuotas = signal<number>(1);

  protected readonly images = computed(() => {
    const p = this.product();
    if (!p) return [];
    return p.images && p.images.length ? p.images : [p.imageUrl];
  });

  protected readonly monthlyPayment = computed(() => {
    const p = this.product();
    if (!p) return 0;
    const base = p.ohPrice ?? p.onlinePrice;
    return base / this.cuotas();
  });

  protected readonly categorySlug = computed(() => {
    const p = this.product();
    if (!p) return '';
    return p.categorySlug ?? CATEGORY_SLUGS[p.category];
  });

  protected readonly categoryLabel = computed(() => {
    const p = this.product();
    if (!p) return '';
    const cat = findCategoryBySlug(p.categorySlug ?? null);
    return cat?.name ?? CATEGORY_LABELS[p.category];
  });

  protected readonly subcategoryLabel = computed(() => {
    const p = this.product();
    if (!p?.subcategorySlug) return '';
    const cat = findCategoryBySlug(p.categorySlug ?? null);
    return cat?.subcategories.find((s) => s.slug === p.subcategorySlug)?.name ?? '';
  });

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? params.get('id');
      if (!slug) {
        this.product.set(null);
        return;
      }
      this.catalogo.detalle(slug).subscribe({
        next: (product) => {
          this.product.set(product);
          this.selectedImage.set(product.images?.[0] ?? product.imageUrl);
          this.storeContext.setFromProduct(product);
        },
        error: () => this.product.set(null),
      });
    });
  }

  discountOf(price: number): number {
    const p = this.product();
    if (!p || !p.regularPrice) return 0;
    return Math.round(((p.regularPrice - price) / p.regularPrice) * 100);
  }

  addToCart() {
    const p = this.product();
    if (p) this.cartService.addToCart(p);
  }
}
