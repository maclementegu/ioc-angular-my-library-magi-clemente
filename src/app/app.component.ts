import { FilAriadnaComponent } from './components/fil-ariadna/fil-ariadna.component';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FilAriadnaComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})

export class App {
  public nomAplicacio = 'MyLibrary';
    protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  onTancarSessio(): void {
    this.auth.tancarSessio();
    this.router.navigateByUrl('/cataleg');
  }
}
