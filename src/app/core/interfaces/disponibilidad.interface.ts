import { ModalidadEntrega } from './modalidad-entrega.interface';

export interface DisponibilidadDto {
  distritoId: number | null;
  tiendaId: number | null;
  tienda: string | null;
  stockDisponible: number;
  hayStock: boolean;
  modalidadesPermitidas: ModalidadEntrega[];
}
