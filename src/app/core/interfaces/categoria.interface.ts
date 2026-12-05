export interface CategoriaDto {
  id: number;
  nombre: string;
  slug: string;
  nivel: number;
  orden: number;
  subcategorias: CategoriaDto[];
}
