import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';
import { NavigationEnd } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { StoreContextService, StoreSection } from '../../../core/services/store-context.service';
import { AuthService } from '../../../core/services/auth.service';
import { MOCK_NAV_CATEGORIES } from '../../../core/mocks/plaza-vea.mock';
import { CartIconComponent } from '../../icons/cart-icon/cart-icon.component';
import { Icon } from '../../icons/icon.model';
import { PackageIconComponent } from '../../icons/package-icon/package-icon.component';
import { UserIconComponent } from '../../icons/user-icon/user-icon.component';
import { ChevronDownIconComponent } from '../../icons/chevron-down-icon/chevron-down-icon.component';
import { MenuIconComponent } from '../../icons/menu-icon/menu-icon.component';
import { SearchIconComponent } from '../../icons/search-icon/search-icon.component';
import { HomeIconComponent } from '../../icons/home-icon/home-icon.component';
import { LoginModalComponent } from '../login-modal/login-modal.component';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterLink,
    CartIconComponent,
    PackageIconComponent,
    UserIconComponent,
    ChevronDownIconComponent,
    MenuIconComponent,
    SearchIconComponent,
    HomeIconComponent,
    LoginModalComponent,
  ],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly router = inject(Router);
  protected readonly cartService = inject(CartService);
  protected readonly storeContext = inject(StoreContextService);
  protected readonly auth = inject(AuthService);
  protected readonly isProductDetail = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => this.checkIsProductDetail(this.router.url)),
      startWith(this.checkIsProductDetail(this.router.url)),
    ),
    { initialValue: this.checkIsProductDetail(this.router.url) },
  );
  protected readonly cartIcon: Icon = { fill: 'none', iconClass: 'w-6 h-6' };
  protected readonly packageIcon: Icon = { fill: 'none', iconClass: 'w-5 h-5' };
  protected readonly userIcon: Icon = { fill: 'none', iconClass: 'w-5 h-5' };
  protected readonly chevronIcon: Icon = { fill: 'none', iconClass: 'w-4 h-4' };
  protected readonly navCategories = signal(MOCK_NAV_CATEGORIES);
  protected readonly isCategoryMenuOpen = signal(false);
  protected readonly isLoginOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly deliveryLocation = signal('Lima, Miraflores');

  private checkIsProductDetail(url: string): boolean {
    const path = url.split('?')[0];
    return path.startsWith('/product/') || path.endsWith('/p');
  }

  protected selectStore(store: StoreSection) {
    this.storeContext.setStore(store);
  }

  protected selectCategory(slug: string) {
    this.storeContext.setFromCategory(slug);
    this.isCategoryMenuOpen.set(false);
  }

  toggleCategoryMenu() {
    this.isCategoryMenuOpen.update((v) => !v);
  }

  protected openLogin() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/mi-cuenta']);
      return;
    }
    this.isLoginOpen.set(true);
  }

  protected closeLogin() {
    this.isLoginOpen.set(false);
  }

  protected submitSearch(event: Event) {
    event.preventDefault();
    const query = this.searchQuery().trim();
    this.router.navigate(['/search'], {
      queryParams: query ? { _query: query } : {},
    });
  }
}
