export type ModalidadEntrega = 'express' | 'programado' | 'recojo';

export interface CarritoEntrada {
  negocioId: number;
  distritoId: number;
  modalidad: ModalidadEntrega;
}

export interface CarritoCreado {
  id: number;
  tokenAnonimo: string | null;
  negocioId: number;
  distritoId: number;
  tiendaId: number;
  tienda: string;
  modalidad: ModalidadEntrega;
  estado: string;
}

export interface LineaCarrito {
  id: number;
  skuId: number;
  codigo: string | null;
  nombre: string | null;
  cantidad: number;
  vendedorId: number | null;
}

export interface Carrito {
  id: number;
  tokenAnonimo: string | null;
  negocioId: number;
  distritoId: number;
  tiendaId: number;
  modalidad: ModalidadEntrega;
  estado: string;
  lineas: LineaCarrito[];
  cupones: string[];
  unidadesTotales: number;
}

export interface LineaEntrada {
  skuId: number;
  cantidad: number;
}

export interface CuponEntrada {
  codigo: string;
}

export interface DescuentoDetalle {
  tipo: 'promocion' | 'cupon' | 'medio_pago';
  referenciaId: number;
  descripcion: string;
  monto: number;
}

export interface LineaCotizada {
  lineaId: number;
  skuId: number;
  codigo: string;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  descuentoPromocionUnitario: number;
  descuentoCuponUnitario: number;
  descuentoMedioPagoUnitario: number;
  descuentoUnitario: number;
  totalLinea: number;
  descuentos: DescuentoDetalle[];
}

export interface Cotizacion {
  lineas: LineaCotizada[];
  subtotal: number;
  descuentoPromocion: number;
  descuentoCupon: number;
  descuentoMedioPago: number;
  descuentoTotal: number;
  envioTotal: number;
  total: number;
  moneda: string;
  medioPagoId: number | null;
}
