import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PageResponse } from '../interfaces/page-response.interface';
import { MedioPago, PedidoDetalle, PedidoEntrada, PedidoPago, PedidoResumen } from '../interfaces/pedido.interface';

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api`;

  mediosPago(): Observable<MedioPago[]> {
    return this.http.get<MedioPago[]>(`${this.base}/medios-pago`);
  }

  crearPedido(entrada: PedidoEntrada): Observable<PedidoResumen> {
    return this.http.post<PedidoResumen>(`${this.base}/pedidos`, entrada);
  }

  pagar(numero: string): Observable<PedidoPago> {
    return this.http.post<PedidoPago>(`${this.base}/pedidos/${numero}/pago`, { aprobado: true });
  }

  misPedidos(): Observable<PageResponse<PedidoResumen>> {
    return this.http.get<PageResponse<PedidoResumen>>(`${this.base}/pedidos`, {
      params: { page: 0, size: 20 },
    });
  }

  detalle(numero: string): Observable<PedidoDetalle> {
    return this.http.get<PedidoDetalle>(`${this.base}/pedidos/${numero}`);
  }
}
