import { Service, computed, signal } from '@angular/core';

export const CREDENCIALS_SIMULADES = { usuari: 'admin', contrasenya: 'angular2026' };

@Service()
export class AuthService {
  private readonly usuariSignal = signal<string | null>(null);

  readonly usuari = this.usuariSignal.asReadonly();
  readonly estaAutenticat = computed(() => this.usuariSignal() !== null);

  iniciarSessio(usuari: string, contrasenya: string): boolean {
    const correcte =
      usuari.trim() === CREDENCIALS_SIMULADES.usuari &&
      contrasenya === CREDENCIALS_SIMULADES.contrasenya;
    this.usuariSignal.set(correcte ? usuari.trim() : null);
    return correcte;
  }

  tancarSessio(): void {
    this.usuariSignal.set(null);
  }
}