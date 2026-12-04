import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoreContextService, StoreSection } from '../../core/services/store-context.service';

@Component({
  selector: 'app-store-home',
  template: `
    <section class="max-w-7xl mx-auto px-6 py-16 text-center">
      <h1 class="text-2xl font-semibold text-neutral-900">{{ title() }}</h1>
    </section>
  `,
})
export class StoreHomeComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly storeContext = inject(StoreContextService);

  protected readonly title = signal('');

  ngOnInit() {
    this.route.data.subscribe((data) => {
      this.title.set(data['title'] ?? '');
      const store = data['store'] as StoreSection | undefined;
      if (store) {
        this.storeContext.setStore(store);
      }
    });
  }
}
