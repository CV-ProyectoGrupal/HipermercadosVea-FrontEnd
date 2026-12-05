import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { Product } from '../../core/models/plaza-vea.model';
import { findCategoryBySlug, MOCK_CATEGORIES } from '../../core/mocks/plaza-vea.mock';
import { CatalogoService } from '../../core/services/catalogo.service';
import { StoreContextService } from '../../core/services/store-context.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

const SLUG_TO_CATEGORY: Record<string, string> = {
  all: 'all',
  todos: 'all',
  catalogo: 'all',
  supermercado: 'supermercado',
  electro: 'electro-y-hogar',
  electrohogar: 'electro-y-hogar',
  'electro-hogar': 'electro-y-hogar',
  'electro-y-hogar': 'electro-y-hogar',
  hogar: 'hogar',
  deportes: 'deportes',
  tecnologia: 'tecnologia',
  moda: 'moda',
  belleza: 'belleza',
  'mundo-infantil': 'mundo-infantil',
  mascotas: 'mascotas',
  ofertas: 'ofertas',
  flash: 'ofertas',
};

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const PRICE_RANGES: { id: string; label: string }[] = [
  { id: 'all', label: 'Todos los precios' },
  { id: '0-25', label: 'Menos de S/ 25' },
  { id: '25-50', label: 'S/ 25 - S/ 50' },
  { id: '50-100', label: 'S/ 50 - S/ 100' },
  { id: '100+', label: 'Más de S/ 100' },
];

function matchesCategory(p: Product, cat: string, subcat: string | null): boolean {
  if (cat === 'all') return true;
  if (cat === 'electro-y-hogar') {
    const isElectroHogar =
      p.category === 'electro' ||
      p.category === 'hogar' ||
      p.categorySlug === 'electro-y-hogar' ||
      p.categorySlug === 'deportes' ||
      p.categorySlug === 'tecnologia' ||
      p.categorySlug === 'hogar';
    if (!isElectroHogar) return false;
  } else if (cat === 'supermercado') {
    if (p.category !== 'supermercado' && p.categorySlug !== 'supermercado') return false;
  } else if (cat === 'ofertas') {
    if (p.category !== 'flash' && (p.discountPercentage ?? 0) < 20) return false;
  } else if (p.categorySlug !== cat && p.category !== cat) {
    return false;
  }
  if (subcat && p.subcategorySlug !== subcat) return false;
  return true;
}

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly storeContext = inject(StoreContextService);
  private readonly catalogo = inject(CatalogoService);

  protected readonly allProducts = signal<Product[]>([]);
  protected readonly navCategories = MOCK_CATEGORIES;
  protected readonly selectedCategory = signal<string>('all');
  protected readonly selectedSubcategory = signal<string | null>(null);
  protected readonly selectedBrands = signal<Set<string>>(new Set());
  protected readonly selectedDiscount = signal<number>(0);
  protected readonly onlyInStock = signal(false);
  protected readonly priceRange = signal<string>('all');
  protected readonly sortBy = signal<string>('relevance');
  protected readonly searchQuery = signal<string>('');
  protected readonly visibleCount = signal<number>(12);

  protected readonly priceRanges = PRICE_RANGES;

  protected readonly activeCategoryDef = computed(() =>
    findCategoryBySlug(this.selectedCategory() === 'all' ? null : this.selectedCategory()),
  );

  protected readonly subcategories = computed(
    () => this.activeCategoryDef()?.subcategories ?? [],
  );

  protected readonly subcategoryLabel = computed(() => {
    const sub = this.selectedSubcategory();
    if (!sub) return '';
    return this.subcategories().find((s) => s.slug === sub)?.name ?? sub;
  });

  protected readonly availableBrands = computed(() => {
    const cat = this.selectedCategory();
    const subcat = this.selectedSubcategory();
    const base = this.allProducts().filter((p) => matchesCategory(p, cat, subcat));
    return [...new Set(base.map((p) => p.brand))].sort();
  });

  protected readonly filteredProducts = computed<Product[]>(() => {
    const cat = this.selectedCategory();
    const subcat = this.selectedSubcategory();
    const brands = this.selectedBrands();
    const minDiscount = this.selectedDiscount();
    const onlyStock = this.onlyInStock();
    const price = this.priceRange();
    const q = normalizeText(this.searchQuery().trim());

    let list = this.allProducts().filter((p) => {
      if (!matchesCategory(p, cat, subcat)) return false;
      if (brands.size && !brands.has(p.brand)) return false;
      if (minDiscount && (p.discountPercentage ?? 0) < minDiscount) return false;
      if (onlyStock && !p.inStock) return false;
      const val = p.onlinePrice;
      if (price === '0-25' && !(val < 25)) return false;
      if (price === '25-50' && !(val >= 25 && val < 50)) return false;
      if (price === '50-100' && !(val >= 50 && val < 100)) return false;
      if (price === '100+' && !(val >= 100)) return false;
      if (q && !normalizeText(`${p.name} ${p.brand}`).includes(q)) return false;
      return true;
    });

    switch (this.sortBy()) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.onlinePrice - b.onlinePrice);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.onlinePrice - a.onlinePrice);
        break;
      case 'discount-desc':
        list = [...list].sort(
          (a, b) => (b.discountPercentage ?? 0) - (a.discountPercentage ?? 0),
        );
        break;
      default:
        break;
    }
    return list;
  });

  protected readonly visibleProducts = computed(() =>
    this.filteredProducts().slice(0, this.visibleCount()),
  );

  protected readonly hasMore = computed(
    () => this.visibleCount() < this.filteredProducts().length,
  );

  protected readonly categoryLabel = computed(() => {
    const id = this.selectedCategory();
    return this.activeCategoryDef()?.name ?? (id === 'all' ? 'Catálogo' : id);
  });

  ngOnInit() {
    this.catalogo.productos().subscribe({
      next: (productos) => this.allProducts.set(productos),
      error: (error) => console.error(error),
    });

    combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(
      ([params, query]) => {
        const pathCategory = params.get('category');
        const pathSubcategory = params.get('subcategory');
        const queryCategory = query.get('category');
        const rawCategory = pathCategory ?? queryCategory;
        const resolvedCat = rawCategory
          ? (SLUG_TO_CATEGORY[rawCategory.toLowerCase()] ?? rawCategory.toLowerCase())
          : 'all';

        this.searchQuery.set(query.get('_query') ?? '');
        this.selectedCategory.set(resolvedCat);
        this.selectedSubcategory.set(pathSubcategory ? pathSubcategory.toLowerCase() : null);
        this.selectedBrands.set(new Set());
        this.visibleCount.set(12);
        if (resolvedCat !== 'all') {
          this.storeContext.setFromCategory(resolvedCat);
        } else if (this.searchQuery().trim() && this.filteredProducts().length > 0) {
          this.storeContext.setFromProduct(this.filteredProducts()[0]);
        } else {
          this.storeContext.clearStore();
        }
      },
    );
  }

  protected toggleBrand(brand: string) {
    const next = new Set(this.selectedBrands());
    if (next.has(brand)) next.delete(brand);
    else next.add(brand);
    this.selectedBrands.set(next);
    this.visibleCount.set(12);
  }

  protected setDiscount(value: number) {
    this.selectedDiscount.set(value);
    this.visibleCount.set(12);
  }

  protected setPriceRange(value: string) {
    this.priceRange.set(value);
    this.visibleCount.set(12);
  }

  protected setSort(value: string) {
    this.sortBy.set(value);
  }

  protected clearFilters() {
    this.selectedBrands.set(new Set());
    this.selectedDiscount.set(0);
    this.onlyInStock.set(false);
    this.priceRange.set('all');
    this.searchQuery.set('');
    this.visibleCount.set(12);
    if (this.route.snapshot.paramMap.get('category')) {
      this.router.navigate(['/', this.selectedCategory()]);
    } else {
      this.selectedCategory.set('all');
      this.selectedSubcategory.set(null);
      this.router.navigate(['/search']);
    }
  }

  protected loadMore() {
    this.visibleCount.update((v) => v + 12);
  }
}
