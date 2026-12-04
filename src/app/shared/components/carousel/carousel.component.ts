import {
  Component,
  ContentChild,
  DestroyRef,
  Input,
  TemplateRef,
  inject,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-carousel',
  imports: [NgTemplateOutlet],
  templateUrl: './carousel.component.html',
})
export class CarouselComponent<T> {
  @Input({ required: true }) items: T[] = [];
  @Input() perPage = 6;
  @Input() perPageMobile = 3;
  @ContentChild(TemplateRef) itemTemplate?: TemplateRef<{ $implicit: T }>;

  protected readonly page = signal(0);
  private readonly isMobile = signal(false);

  constructor() {
    const media = window.matchMedia('(max-width: 639px)');
    this.isMobile.set(media.matches);
    const onChange = (event: MediaQueryListEvent) => {
      this.isMobile.set(event.matches);
      this.page.set(0);
    };
    media.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => media.removeEventListener('change', onChange));
  }

  protected perView(): number {
    return this.isMobile() ? this.perPageMobile : this.perPage;
  }

  protected dots(): number[] {
    return Array.from({ length: Math.ceil(this.items.length / this.perView()) }, (_, i) => i);
  }
}
