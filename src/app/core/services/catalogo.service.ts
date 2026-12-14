import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { PageResponse } from '../interfaces/page-response.interface';
import { ProductoDetalleDto } from '../interfaces/producto-detalle.interface';
import { ProductoListadoDto } from '../interfaces/producto-listado.interface';
import { Product } from '../models/plaza-vea.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);

  productos(negocioId = 1): Observable<Product[]> {
    return this.http
      .get<PageResponse<ProductoListadoDto>>(`${environment.apiUrl}/api/productos`, {
        params: { negocioId },
      })
      .pipe(map((pagina) => pagina.contenido.map(toProduct)));
  }

  detalle(slug: string, negocioId = 1): Observable<Product> {
    return this.http
      .get<ProductoDetalleDto>(
        `${environment.apiUrl}/api/productos/${encodeURIComponent(slug)}`,
        { params: { negocioId } },
      )
      .pipe(map(toDetailProduct));
  }
}

const toProduct = (p: ProductoListadoDto): Product => ({
  id: String(p.id),
  slug: p.slug,
  name: p.nombre,
  brand: p.marca ?? '',
  imageUrl: p.imagenPrincipal ?? '',
  regularPrice: p.precio,
  onlinePrice: p.precio,
  category: 'supermercado',
  inStock: p.hayStock,
});

const toDetailProduct = (d: ProductoDetalleDto): Product => {
  const sku = d.skus[0];
  return {
    id: String(d.id),
    slug: d.slug,
    name: d.nombre,
    brand: d.marca ?? '',
    sku: sku?.codigo,
    skuId: sku?.id,
    imageUrl: sku?.imagenes[0] ?? '',
    images: d.skus.flatMap((s) => s.imagenes),
    regularPrice: sku?.precio ?? 0,
    onlinePrice: sku?.precio ?? 0,
    category: 'supermercado',
    inStock: d.disponibilidad.hayStock,
    stock: d.disponibilidad.stockDisponible,
    soldBy: d.vendedor ?? undefined,
  };
};
