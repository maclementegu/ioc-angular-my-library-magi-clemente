import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss',
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  protected readonly errorAcces = signal('');

  protected readonly formulari = this.fb.nonNullable.group({
    usuari: ['', Validators.required],
    contrasenya: ['', Validators.required],
  });

  onEnviar(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }
    const { usuari, contrasenya } = this.formulari.getRawValue();
    if (!this.auth.iniciarSessio(usuari, contrasenya)) {
      this.errorAcces.set('Usuari o contrasenya incorrectes.');
      return;
    }
    this.errorAcces.set('');
    this.router.navigateByUrl(this.destiDespresDelLogin());
  }

  private destiDespresDelLogin(): string {
    const returnUrl = this.ruta.snapshot.queryParamMap.get('returnUrl');
    // Només acceptem rutes internes de l'app (evita redireccions a altres webs).
    return returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')
      ? returnUrl
      : '/gestio';
  }
}