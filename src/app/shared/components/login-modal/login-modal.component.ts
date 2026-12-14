import { Component, inject, output, signal } from '@angular/core';
import { CloseIconComponent } from '../../icons/close-icon/close-icon.component';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login-modal',
  imports: [CloseIconComponent],
  templateUrl: './login-modal.component.html',
})
export class LoginModalComponent {
  private readonly auth = inject(AuthService);
  readonly closed = output<void>();

  protected readonly mode = signal<'login' | 'register'>('login');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly name = signal('');
  protected readonly accepted = signal(false);
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected close() {
    this.closed.emit();
  }

  protected toggleMode() {
    this.mode.update((m) => (m === 'login' ? 'register' : 'login'));
    this.error.set('');
  }

  protected async submit(event: Event) {
    event.preventDefault();
    this.error.set('');
    if (this.mode() === 'register' && !this.accepted()) {
      this.error.set('Debes aceptar las políticas de uso de datos personales.');
      return;
    }
    const email = this.email().trim();
    const password = this.password();
    if (!email || !password) {
      this.error.set('Completa correo y contraseña.');
      return;
    }
    this.loading.set(true);
    try {
      if (this.mode() === 'register') {
        const name = this.name().trim();
        if (!name) {
          this.error.set('Ingresa tu nombre.');
          return;
        }
        await this.auth.register(name, email, password);
      } else {
        await this.auth.login(email, password);
      }
      this.close();
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'No se pudo completar la acción.');
    } finally {
      this.loading.set(false);
    }
  }
}
