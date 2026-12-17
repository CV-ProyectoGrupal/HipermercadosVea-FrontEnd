import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ClienteService } from '../../core/services/cliente.service';
import { ClientePerfil } from '../../core/interfaces/cliente-perfil.interface';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly clienteService = inject(ClienteService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  protected readonly success = signal('');
  protected readonly perfil = signal<ClientePerfil | null>(null);

  protected readonly nombres = signal('');
  protected readonly apellidos = signal('');
  protected readonly tipoDocumento = signal('dni');
  protected readonly numeroDocumento = signal('');
  protected readonly telefono = signal('');
  protected readonly fechaNacimiento = signal('');

  ngOnInit(): void {
    this.clienteService.miPerfil().subscribe({
      next: (perfil) => {
        this.perfil.set(perfil);
        this.nombres.set(perfil.nombres ?? '');
        this.apellidos.set(perfil.apellidos ?? '');
        this.tipoDocumento.set(perfil.tipoDocumento ?? 'dni');
        this.numeroDocumento.set(perfil.numeroDocumento ?? '');
        this.telefono.set(perfil.telefono ?? '');
        this.fechaNacimiento.set(perfil.fechaNacimiento ?? '');
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(this.mensaje(err, 'No se pudo cargar tu perfil.'));
        this.loading.set(false);
      },
    });
  }

  protected guardar(event: Event): void {
    event.preventDefault();
    this.error.set('');
    this.success.set('');
    this.saving.set(true);
    this.clienteService
      .actualizarPerfil({
        nombres: this.nombres().trim() || null,
        apellidos: this.apellidos().trim() || null,
        tipoDocumento: this.tipoDocumento() || null,
        numeroDocumento: this.numeroDocumento().trim() || null,
        telefono: this.telefono().trim() || null,
        fechaNacimiento: this.fechaNacimiento() || null,
      })
      .subscribe({
        next: (perfil) => {
          this.perfil.set(perfil);
          this.success.set('Datos guardados.');
          this.saving.set(false);
        },
        error: (err) => {
          this.error.set(this.mensaje(err, 'No se pudo guardar tu perfil.'));
          this.saving.set(false);
        },
      });
  }

  protected async cerrarSesion(): Promise<void> {
    await this.auth.logout();
    this.router.navigate(['/']);
  }

  private mensaje(err: unknown, porDefecto: string): string {
    const error = err as { status?: number; error?: { mensaje?: string; message?: string } };
    if (error?.status === 401) return 'Sesión no válida. Inicia sesión otra vez.';
    return error?.error?.mensaje ?? error?.error?.message ?? porDefecto;
  }
}
