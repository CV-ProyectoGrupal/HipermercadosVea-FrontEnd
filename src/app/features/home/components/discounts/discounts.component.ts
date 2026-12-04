import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DiscountBanner {
  url: string;
  aspectRatio: string;
}

@Component({
  selector: 'app-discounts',
  imports: [CommonModule],
  templateUrl: './discounts.component.html',
})
export class DiscountsComponent {
  protected readonly images: DiscountBanner[] = [
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-NF-PP-D-LAVADORA-2311-3011-1-AB.webp',
      aspectRatio: '822/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-NF-PP-D-LB-2311-3011-2-B.webp',
      aspectRatio: '822/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-NF-PP-D-COCINA-2311-3011-3-B.webp',
      aspectRatio: '822/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-F-PP-D-PANETONES-2311-3011-4-A.webp',
      aspectRatio: '1258/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-F-PP-D-CANASTA-2311-3011-5-A.webp',
      aspectRatio: '1258/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-NF-PP-D-PEDS-2311-3011-6-C.webp',
      aspectRatio: '822/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-NF-PP-D-PUERI-2311-3011-7A.webp',
      aspectRatio: '822/600',
    },
    {
      url: 'https://plazavea.vteximg.com.br/arquivos/HP-BANNERDESTACADO-F-PP-D-CARNES-2311-3011-8A.webp',
      aspectRatio: '822/600',
    },
  ];
}
