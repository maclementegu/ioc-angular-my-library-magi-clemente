import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BarraFiltresComponent } from '../../components/barra-filtres/barra-filtres.component';
import { LlistaLlibresComponent } from '../../components/llista-llibres/llista-llibres.component';
import { CategoriaLlibre, FiltresLlibre, Llibre } from '../../models/llibre.model';
import { LlibreService } from '../../services/llibre.service';

@Component({
  selector: 'app-cataleg-page',
  imports: [LlistaLlibresComponent, BarraFiltresComponent, DatePipe],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss',
})
export class CatalegPageComponent implements OnInit {
  protected readonly llibreService = inject(LlibreService);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  public llibreSeleccionat: Llibre | null = null;
  public filtresInicials: FiltresLlibre = { text: '', categoria: '' };

  ngOnInit(): void {
    const params = this.ruta.snapshot.queryParamMap;
    this.filtresInicials = {
      text: params.get('text') ?? '',
      categoria: (params.get('categoria') ?? '') as CategoriaLlibre | '',
    };
    this.llibreService.cerca(this.filtresInicials);
  }

  onFiltresCanviats(filtres: FiltresLlibre): void {
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: { text: filtres.text || null, categoria: filtres.categoria || null },
      queryParamsHandling: 'merge',
    });
    this.llibreService.cerca(filtres);
  }

  onObreDetall(): void {
    if (!this.llibreSeleccionat) {
      return;
    }
    this.router.navigate(['/cataleg', this.llibreSeleccionat.id], {
      queryParams: { tab: 'resum' },
      queryParamsHandling: 'merge',
    });
  }

  onReintentar(): void {
    this.llibreService.reintentar();
  }

  onSelecciona(llibre: Llibre): void {
    this.llibreSeleccionat = llibre;
  }

  onTancarDetall(): void {
    this.llibreSeleccionat = null;
  }
}
