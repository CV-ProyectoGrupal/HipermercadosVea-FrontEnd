export interface PromocionVisibleDto {
  id: number;
  codigo: string;
  nombre: string;
  tipo: 'descuento_monto' | 'descuento_porcentaje';
  valor: number;
  descripcion: string;
}
