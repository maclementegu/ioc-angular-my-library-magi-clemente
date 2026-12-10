import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

interface Miga {
  titol: string;
  url: string;
}

@Component({
  selector: 'app-fil-ariadna',
  imports: [RouterLink],
  templateUrl: './fil-ariadna.component.html',
  styleUrl: './fil-ariadna.component.scss',
})
export class FilAriadnaComponent {
  private readonly router = inject(Router);
  private readonly rutaArrel = inject(ActivatedRoute);

  protected readonly migues = signal<Miga[]>([]);

  constructor() {
    this.router.events
      .pipe(
        filter((esdeveniment) => esdeveniment instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.migues.set(this.construir(this.rutaArrel.root, '', [])));
  }

  private construir(ruta: ActivatedRoute, urlBase: string, migues: Miga[]): Miga[] {
    for (const fill of ruta.children) {
      const segments = fill.snapshot.url.map((segment) => segment.path).join('/');
      const url = segments ? `${urlBase}/${segments}` : urlBase;
      const titol = fill.snapshot.data['titol'] as string | undefined;
      if (titol && segments) {
        migues.push({ titol, url });
      }
      this.construir(fill, url, migues);
    }
    return migues;
  }
}
