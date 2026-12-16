import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Carrito,
  CarritoCreado,
  CarritoEntrada,
  Cotizacion,
  CuponEntrada,
  LineaEntrada,
} from '../interfaces/carrito.interface';

const TOKEN_HEADER = 'X-Carrito-Token';

@Injectable({ providedIn: 'root' })
export class CarritoApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/carritos`;

  crear(entrada: CarritoEntrada): Observable<CarritoCreado> {
    return this.http.post<CarritoCreado>(this.base, entrada);
  }

  ver(id: number, token?: string | null): Observable<Carrito> {
    return this.http.get<Carrito>(`${this.base}/${id}`, this.options(token));
  }

  agregarLinea(id: number, linea: LineaEntrada, token?: string | null): Observable<Carrito> {
    return this.http.post<Carrito>(`${this.base}/${id}/lineas`, linea, this.options(token));
  }

  cambiarCantidad(
    id: number,
    skuId: number,
    linea: LineaEntrada,
    token?: string | null,
  ): Observable<Carrito> {
    return this.http.put<Carrito>(`${this.base}/${id}/lineas/${skuId}`, linea, this.options(token));
  }

  quitarLinea(id: number, skuId: number, token?: string | null): Observable<Carrito> {
    return this.http.delete<Carrito>(`${this.base}/${id}/lineas/${skuId}`, this.options(token));
  }

  aplicarCupon(id: number, cupon: CuponEntrada, token?: string | null): Observable<Carrito> {
    return this.http.post<Carrito>(`${this.base}/${id}/cupones`, cupon, this.options(token));
  }

  quitarCupon(id: number, codigo: string, token?: string | null): Observable<Carrito> {
    return this.http.delete<Carrito>(
      `${this.base}/${id}/cupones/${encodeURIComponent(codigo)}`,
      this.options(token),
    );
  }

  cotizar(id: number, token?: string | null, medioPagoId?: number | null): Observable<Cotizacion> {
    const params: Record<string, string> = {};
    if (medioPagoId != null) params['medioPagoId'] = String(medioPagoId);
    return this.http.get<Cotizacion>(`${this.base}/${id}/cotizacion`, {
      ...this.options(token),
      params,
    });
  }

  private options(token?: string | null) {
    return token ? { headers: new HttpHeaders({ [TOKEN_HEADER]: token }) } : {};
  }
}
