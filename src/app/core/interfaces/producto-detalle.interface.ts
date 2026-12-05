import { DisponibilidadDto } from './disponibilidad.interface';
import { PromocionVisibleDto } from './promocion-visible.interface';
import { SkuDto } from './sku.interface';

export interface ProductoDetalleDto {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
  infoInteres: string | null;
  categoriaId: number;
  categoria: string | null;
  marcaId: number | null;
  marca: string | null;
  vendedorId: number;
  vendedor: string | null;
  atributos: Record<string, unknown>;
  skus: SkuDto[];
  promocion: PromocionVisibleDto | null;
  disponibilidad: DisponibilidadDto;
}
