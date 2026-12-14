import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClientePerfil, ClientePerfilUpdate } from '../interfaces/cliente-perfil.interface';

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
}
