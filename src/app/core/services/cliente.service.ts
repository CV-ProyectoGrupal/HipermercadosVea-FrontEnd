import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClientePerfil, ClientePerfilUpdate } from '../interfaces/cliente-perfil.interface';
import { Direccion, DireccionEntrada } from '../interfaces/pedido.interface';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/clientes`;

  miPerfil(): Observable<ClientePerfil> {
    return this.http.get<ClientePerfil>(`${this.base}/me`);
  }

  actualizarPerfil(data: ClientePerfilUpdate): Observable<ClientePerfil> {
    return this.http.put<ClientePerfil>(`${this.base}/me`, data);
  }

  direcciones(): Observable<Direccion[]> {
    return this.http.get<Direccion[]>(`${this.base}/me/direcciones`);
  }

  crearDireccion(data: DireccionEntrada): Observable<Direccion> {
    return this.http.post<Direccion>(`${this.base}/me/direcciones`, data);
  }

  eliminarDireccion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/me/direcciones/${id}`);
  }
}
