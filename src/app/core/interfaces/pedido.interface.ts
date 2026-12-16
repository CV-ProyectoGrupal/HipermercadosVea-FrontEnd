export interface MedioPago {
  id: number;
  codigo: string;
  nombre: string;
  tipo: string;
}

export interface Direccion {
  id: number;
  alias: string | null;
  direccion: string;
  referencia: string | null;
  zonaId: number;
  esPredeterminada: boolean;
}

export interface DireccionEntrada {
  alias: string | null;
  direccion: string;
  referencia: string | null;
  zonaId: number;
  esPredeterminada: boolean;
}

export interface PedidoEntrada {
  carritoId: number;
  medioPagoId: number;
  direccionId?: number;
  puntoRecojoId?: number;
  slotId?: number;
}

export interface PedidoResumen {
  id: number;
  numero: string;
  estado: string;
  subtotal: number;
  descuentoTotal: number;
  envioTotal: number;
  total: number;
  moneda: string;
  creadoEn: string;
  cantidadLineas: number;
}

export interface PedidoPago {
  id: number;
  numero: string;
  estado: string;
  total: number;
  estadoPago: string;
  intento: string;
}

export interface LineaPedido {
  id: number;
  skuId: number;
  codigo: string;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  descuentoUnitario: number;
  totalLinea: number;
}

export interface GrupoPedido {
  id: number;
  vendedor: string;
  tienda: string;
  modalidad: string;
  estado: string;
  direccionTexto: string | null;
  costoEnvio: number;
  lineas: LineaPedido[];
}

export interface PagoPedido {
  id: number;
  medioPago: string;
  monto: number;
  estado: string;
  creadoEn: string;
}

export interface PedidoDetalle {
  id: number;
  numero: string;
  estado: string;
  subtotal: number;
  descuentoTotal: number;
  envioTotal: number;
  total: number;
  moneda: string;
  creadoEn: string;
  grupos: GrupoPedido[];
  pagos: PagoPedido[];
}

const ETIQUETAS_ESTADO: Record<string, string> = {
  creado: 'Creado',
  pendiente: 'Pendiente',
  pago_pendiente: 'Pago pendiente',
  pagado: 'Pagado',
  en_preparacion: 'En preparación',
  listo_para_despacho: 'Listo para despacho',
  listo_para_recojo: 'Listo para recojo',
  en_camino: 'En camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
  pago_rechazado: 'Pago rechazado',
  devuelto: 'Devuelto',
};

export function etiquetaEstado(estado: string): string {
  return ETIQUETAS_ESTADO[estado] ?? estado;
}
