import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { BarraFiltresComponent } from '../../components/barra-filtres/barra-filtres.component';
import { LlistaLlibresComponent } from '../../components/llista-llibres/llista-llibres.component';
import { FiltresLlibre, Llibre } from '../../models/llibre.model';
import { LlibreService } from '../../services/llibre.service';

@Component({
  selector: 'app-cataleg-page',
  imports: [LlistaLlibresComponent, BarraFiltresComponent, DatePipe],
  templateUrl: './cataleg-page.component.html',
  styleUrl: './cataleg-page.component.scss',
})
export class CatalegPageComponent implements OnInit {
  protected readonly llibreService = inject(LlibreService);
  public llibreSeleccionat: Llibre | null = null;

  ngOnInit(): void {
    this.llibreService.cerca({ text: '', categoria: '' });
  }

  onFiltresCanviats(filtres: FiltresLlibre): void {
    this.llibreService.cerca(filtres);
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
