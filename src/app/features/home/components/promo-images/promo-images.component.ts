import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-promo-images',
  imports: [CommonModule],
  templateUrl: './promo-images.component.html',
})
export class PromoImagesComponent {
  protected readonly promoImages = [
    'https://plazavea.vteximg.com.br/arquivos/FRANJA-HP-D-VERANEA-PV-DIC2026.webp?v=639319233491730000',
  ];
}
