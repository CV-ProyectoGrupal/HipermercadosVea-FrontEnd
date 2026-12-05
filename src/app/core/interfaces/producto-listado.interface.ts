export interface ProductoListadoDto {
  id: number;
  nombre: string;
  slug: string;
  categoriaId: number;
  marcaId: number | null;
  marca: string | null;
  vendedorId: number;
  imagenPrincipal: string | null;
  precio: number;
  moneda: string;
  hayStock: boolean;
}
