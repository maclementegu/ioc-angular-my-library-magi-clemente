import { Component, inject, signal } from '@angular/core';
import { LlibreService } from '../../services/llibre.service';

@Component({
  selector: 'app-gestio-page',
  templateUrl: './gestio-page.component.html',
})
export class GestioPageComponent {
  private readonly llibreService = inject(LlibreService);
  protected readonly missatge = signal('');

  onAfegirDeProva(): void {
    this.llibreService
      .crearLlibre({
        titol: 'Llibre de prova',
        autor: 'Autor de prova',
        descripcio: 'Creat amb POST des de la zona de gestió.',
        categoria: 'Novel·la',
        valoracio: 3,
        destacat: false,
      })
      .subscribe({
        next: (llibre) => this.missatge.set(`Llibre "${llibre.titol}" creat amb POST (id ${llibre.id}).`),
        error: () => this.missatge.set("No s'ha pogut crear el llibre. Torna-ho a provar."),
      });
  }
}
