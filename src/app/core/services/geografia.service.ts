import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PageResponse } from '../interfaces/page-response.interface';

interface Zona {
  id: number;
  nombre: string;
}

@Injectable({ providedIn: 'root' })
export class GeografiaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api`;
  private distrito: number | null = null;

  distritoConCobertura(negocioId: number): Observable<number> {
    if (this.distrito) return of(this.distrito);
    return this.http
      .get<PageResponse<Zona>>(`${this.base}/zonas`, { params: { nivel: 'distrito', size: 50 } })
      .pipe(
        map((page) => [
          ...page.contenido.filter((z) => z.nombre === 'Miraflores'),
          ...page.contenido.filter((z) => z.nombre !== 'Miraflores'),
        ]),
        switchMap((zonas) =>
          forkJoin(
            zonas.map((z) =>
              this.http
                .get(`${this.base}/cobertura`, { params: { distritoId: z.id, negocioId } })
                .pipe(
                  map(() => z.id),
                  catchError(() => of(null)),
                ),
            ),
          ),
        ),
        map((ids) => ids.find((id): id is number => id !== null)),
        switchMap((id) => {
          if (!id) return throwError(() => new Error('No hay cobertura de entrega disponible.'));
          this.distrito = id;
          return of(id);
        }),
      );
  }
}
