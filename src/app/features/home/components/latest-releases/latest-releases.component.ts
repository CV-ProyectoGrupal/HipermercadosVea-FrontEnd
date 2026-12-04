import { Component } from '@angular/core';
import { CarouselComponent } from '../../../../shared/components/carousel/carousel.component';

@Component({
  selector: 'app-latest-releases',
  imports: [CarouselComponent],
  templateUrl: './latest-releases.component.html',
})
export class LatestReleasesComponent {
  protected readonly images = [
    'https://plazavea.vteximg.com.br/arquivos/NF-HE-HP-CATEGORIA-CLIMA2-NOV2026.webp',
    'https://plazavea.vteximg.com.br/arquivos/F-HE-HP-CATEGORIA-ATUNFLORIDA-1.webp',
    'https://plazavea.vteximg.com.br/arquivos/NF-HE-HP-CATEGORIA-SINGULAR-REGALOS.webp',
    'https://plazavea.vteximg.com.br/arquivos/F-HE-HP-CATEGORIA-FLORENCIA-1A.webp',
    'https://plazavea.vteximg.com.br/arquivos/MKP-HE-HP-CATEGORIA-BARBIE.webp',
    'https://plazavea.vteximg.com.br/arquivos/F-HE-HP-CATEGORIA-FIDEOS-ARIH-1.webp',
    'https://plazavea.vteximg.com.br/arquivos/MKP-HE-HP-CATEGORIA-PRACTIKA.webp',
    'https://plazavea.vteximg.com.br/arquivos/F-HE-HP-CATEGORIA-BEBIDAS-HOLYPOP-1.webp',
    'https://plazavea.vteximg.com.br/arquivos/MKP-HE-HP-CATEGORIA-FARPLAST.webp',
    'https://plazavea.vteximg.com.br/arquivos/F-HE-HP-CATEGORIA-POSTRES-POPPIES-1.webp',
    'https://plazavea.vteximg.com.br/arquivos/MKP-HE-HP-CATEGORIA-INFANTI.webp',
    'https://plazavea.vteximg.com.br/arquivos/MKP-HE-HP-CATEGORIA-FINEZZA.webp',
  ];
}
