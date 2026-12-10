import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Llibre } from '../../models/llibre.model';
import { LlibreService } from '../../services/llibre.service';

type Pestanya = 'resum' | 'dades';

interface EstatDetall {
  fase: 'carregant' | 'exit' | 'error';
  llibre?: Llibre;
}

@Component({
  selector: 'app-llibre-detall-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './llibre-detall-page.component.html',
  styleUrl: './llibre-detall-page.component.scss',
})
export class LlibreDetallPageComponent {
  private readonly ruta = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly llibreService = inject(LlibreService);

  protected readonly pestanya = toSignal(
    this.ruta.queryParamMap.pipe(
      map((params): Pestanya => (params.get('tab') === 'dades' ? 'dades' : 'resum')),
    ),
    { initialValue: 'resum' as Pestanya },
  );

  protected readonly estat = toSignal(
    this.ruta.paramMap.pipe(
      switchMap((params) =>
        this.llibreService.obtenirLlibre(params.get('id') ?? '').pipe(
          map((llibre): EstatDetall => ({ fase: 'exit', llibre })),
          startWith<EstatDetall>({ fase: 'carregant' }),
          catchError(() => of<EstatDetall>({ fase: 'error' })),
        ),
      ),
    ),
    { initialValue: { fase: 'carregant' } as EstatDetall },
  );

  onTornar(): void {
    this.router.navigate(['/cataleg'], {
      queryParams: { tab: null },
      queryParamsHandling: 'merge',
    });
  }
}