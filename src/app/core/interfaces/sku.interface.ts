export interface SkuDto {
  id: number;
  codigo: string;
  ean: string | null;
  variante: string | null;
  pesoG: number | null;
  volumenCm3: number | null;
  activo: boolean;
  imagenes: string[];
  precio: number | null;
  moneda: string | null;
}
